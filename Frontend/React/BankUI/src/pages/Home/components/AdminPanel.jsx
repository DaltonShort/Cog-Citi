import { useEffect, useState } from 'react';
import { userAPI } from '../../../services/authService';

const AdminPanel = ({ currentUser, onBack, onLogout }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ username: '', accountType: 'user' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getAllUsers();
      setUsers(response.users);
    } catch (error) {
      setError('Failed to load users: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setEditForm({ username: user.username, accountType: user.account_type });
    setError('');
    setSuccess('');
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
    setEditForm({ username: '', accountType: 'user' });
    setError('');
    setSuccess('');
  };

  const handleUpdateUser = async () => {
    if (!editingUser) return;

    try {
      await userAPI.updateUser(editingUser.id, editForm);
      setSuccess('User updated successfully!');
      setEditingUser(null);
      setEditForm({ username: '', accountType: 'user' });
      await loadUsers(); // Reload the user list
    } catch (error) {
      setError('Failed to update user: ' + error.message);
    }
  };

  const handleDeleteUser = async (userId, username) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await userAPI.deleteUser(userId);
      setSuccess('User deleted successfully!');
      await loadUsers(); // Reload the user list
    } catch (error) {
      setError('Failed to delete user: ' + error.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <section>
        <h2>Admin Panel</h2>
        <p>Loading users...</p>
      </section>
    );
  }

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Admin Panel - User Management</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={onBack}
            style={{
              padding: '0.4rem 0.8rem',
              fontSize: '0.9rem',
              background: '#6b7280',
              color: '#fff',
              border: 'none',
              borderRadius: '0.3rem',
              cursor: 'pointer'
            }}
          >
            Back to Dashboard
          </button>
          <button onClick={onLogout} style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
            Logout
          </button>
        </div>
      </div>

      <div className="card" style={{ background: '#fef3c7', borderColor: '#f59e0b', marginBottom: '1rem' }}>
        <p style={{ margin: 0, color: '#92400e' }}>
          <strong>Admin Panel:</strong> You can view, edit, and delete user accounts. Be careful with delete operations.
        </p>
      </div>

      {error && (
        <div className="card" style={{ background: '#fee2e2', borderColor: '#dc2626', marginBottom: '1rem' }}>
          <p style={{ margin: 0, color: '#991b1b' }}>{error}</p>
        </div>
      )}

      {success && (
        <div className="card" style={{ background: '#d1fae5', borderColor: '#10b981', marginBottom: '1rem' }}>
          <p style={{ margin: 0, color: '#065f46' }}>{success}</p>
        </div>
      )}

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ background: '#f9fafb' }}>
              <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>ID</th>
              <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Username</th>
              <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Account Type</th>
              <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Created</th>
              <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '0.75rem' }}>{user.id}</td>
                <td style={{ padding: '0.75rem' }}>
                  {editingUser?.id === user.id ? (
                    <input
                      type="text"
                      value={editForm.username}
                      onChange={(e) => setEditForm(prev => ({ ...prev, username: e.target.value }))}
                      style={{ width: '100%', padding: '0.25rem' }}
                    />
                  ) : (
                    user.username
                  )}
                </td>
                <td style={{ padding: '0.75rem' }}>
                  {editingUser?.id === user.id ? (
                    <select
                      value={editForm.accountType}
                      onChange={(e) => setEditForm(prev => ({ ...prev, accountType: e.target.value }))}
                      style={{ width: '100%', padding: '0.25rem' }}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  ) : (
                    <span style={{
                      background: user.account_type === 'admin' ? '#fef3c7' : '#f0fdf4',
                      color: user.account_type === 'admin' ? '#92400e' : '#166534',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.8rem'
                    }}>
                      {user.account_type}
                    </span>
                  )}
                </td>
                <td style={{ padding: '0.75rem', fontSize: '0.9rem', color: '#6b7280' }}>
                  {formatDate(user.created_at)}
                </td>
                <td style={{ padding: '0.75rem' }}>
                  {editingUser?.id === user.id ? (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={handleUpdateUser}
                        style={{
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.8rem',
                          background: '#10b981',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '0.25rem',
                          cursor: 'pointer'
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        style={{
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.8rem',
                          background: '#6b7280',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '0.25rem',
                          cursor: 'pointer'
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handleEdit(user)}
                        style={{
                          padding: '0.25rem 0.5rem',
                          fontSize: '0.8rem',
                          background: '#3b82f6',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '0.25rem',
                          cursor: 'pointer'
                        }}
                      >
                        Edit
                      </button>
                      {user.id !== currentUser.id && (
                        <button
                          onClick={() => handleDeleteUser(user.id, user.username)}
                          style={{
                            padding: '0.25rem 0.5rem',
                            fontSize: '0.8rem',
                            background: '#ef4444',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '0.25rem',
                            cursor: 'pointer'
                          }}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f9fafb', borderRadius: '0.5rem' }}>
        <h3 style={{ marginTop: 0 }}>User Management Summary</h3>
        <p><strong>Total Users:</strong> {users.length}</p>
        <p><strong>Admin Users:</strong> {users.filter(u => u.account_type === 'admin').length}</p>
        <p><strong>Regular Users:</strong> {users.filter(u => u.account_type === 'user').length}</p>
      </div>
    </section>
  );
};

export default AdminPanel;