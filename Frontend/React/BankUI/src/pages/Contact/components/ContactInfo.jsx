const ContactInfo = ({ items }) => (
  <div className="card-list" style={{ marginBottom: '1rem' }}>
    {items.map((item) => (
      <article key={item.id} className="card">
        <strong>{item.label}</strong>
        <p>{item.value}</p>
      </article>
    ))}
  </div>
);

export default ContactInfo;
