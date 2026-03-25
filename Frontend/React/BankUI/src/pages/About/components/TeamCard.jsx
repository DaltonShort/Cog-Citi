const TeamCard = ({ member }) => (
  <>
    <p><strong>{member.role}</strong></p>
    <p>{member.bio}</p>
  </>
);

export default TeamCard;
