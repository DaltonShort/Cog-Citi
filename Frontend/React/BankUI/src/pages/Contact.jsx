import { useEffect, useState } from 'react';
import { getContactInfo } from '../services/apiService';

const Contact = () => {
  const [contactInfo, setContactInfo] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    getContactInfo().then(setContactInfo);
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback(`Thanks, ${form.name || 'customer'}! Message sent to our support team.`);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section>
      <h2>Contact</h2>
      <p>Contact details are loaded from mocked API data.</p>

      <div className="card-list" style={{ marginBottom: '1rem' }}>
        {contactInfo.map((item) => (
          <article key={item.id} className="card">
            <strong>{item.label}</strong>
            <p>{item.value}</p>
          </article>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="card">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Message
          <textarea name="message" rows="4" value={form.message} onChange={handleChange} required />
        </label>
        <button type="submit">Submit</button>
      </form>

      {feedback && <p style={{ marginTop: '1rem', color: '#0f766e' }}>{feedback}</p>}
    </section>
  );
};

export default Contact;
