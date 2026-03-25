import { useEffect, useState } from 'react';
import { getTeam } from '../services/apiService';
import CardList from '../components/CardList';

const About = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTeam().then((data) => {
      setTeam(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading team data...</p>;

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
        renderItem={(member) => (
          <>
            <p>{member.role}</p>
            <p>{member.bio}</p>
          </>
        )}
      />
    </section>
  );
};

export default About;
