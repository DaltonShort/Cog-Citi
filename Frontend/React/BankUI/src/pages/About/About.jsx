import { useEffect, useState } from 'react';
import { getTeam } from '../../services/apiService';
import { authAPI, userAPI } from '../../services/authService';
import TeamCard from './components/TeamCard';
import CardList from '../../components/CardList';

const About = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', password: '', accountType: 'user' });
  const [editUserId, setEditUserId] = useState(null);
  const [editUser, setEditUser] = useState({ username: '', accountType: 'user' });
  const [error, setError] = useState('');

  const refreshUsers = async () => {
    try {
      const userResponse = await userAPI.getAllUsers();
      setUsers(userResponse.users);
      setIsAdmin(true);
    } catch (err) {
      setIsAdmin(false);
      console.error('Admin data fetch error:', err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const teamData = await getTeam();
        setTeam(teamData);

        if (authAPI.isAuthenticated()) {
          await refreshUsers();
        }
      } catch (err) {
        console.error('Error loading About page data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await userAPI.createUser(newUser);
      setNewUser({ username: '', password: '', accountType: 'user' });
      await refreshUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStartEdit = (user) => {
    setEditUserId(user.id);
    setEditUser({ username: user.username, accountType: user.account_type });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await userAPI.updateUser(editUserId, editUser);
      setEditUserId(null);
      setEditUser({ username: '', accountType: 'user' });
      await refreshUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    setError('');
    try {
      await userAPI.deleteUser(userId);
      await refreshUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <section>
      <h2>About Us</h2>
      <p>
        Bank Design UI is a frontend sample for banking workflows. This project
        uses static collections as a mocked API and React hooks/routing.
      </p>

      <h3>Team</h3>
      <CardList
        items={team}
        renderItem={(member) => <TeamCard member={member} />}
      />

      {isAdmin && (
        <div>
          <h3>Admin User Management</h3>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleCreateUser} style={{ marginBottom: '1rem' }}>
            <h4>Create User</h4>
            <div>
              <input
                placeholder="Username"
                value={newUser.username}
                onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={newUser.password}
                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                required
              />
              <select
                value={newUser.accountType}
                onChange={(e) => setNewUser({ ...newUser, accountType: e.target.value })}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <button type="submit">Create</button>
            </div>
          </form>

          {editUserId && (
            <form onSubmit={handleUpdateUser} style={{ marginBottom: '1rem' }}>
              <h4>Edit User</h4>
              <div>
                <input
                  value={editUser.username}
                  onChange={(e) => setEditUser({ ...editUser, username: e.target.value })}
                  required
                />
                <select
                  value={editUser.accountType}
                  onChange={(e) => setEditUser({ ...editUser, accountType: e.target.value })}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
                <button type="submit">Save</button>
                <button type="button" onClick={() => setEditUserId(null)}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Password Hash</th>
                <th>Account Type</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>{user.password_hash}</td>
                  <td>{user.account_type}</td>
                  <td>{user.created_at}</td>
                  <td>
                    <button onClick={() => handleStartEdit(user)}>Edit</button>
                    <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default About;
