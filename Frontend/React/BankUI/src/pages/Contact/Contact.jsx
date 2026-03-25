import { useEffect, useState } from 'react';
import { getContactInfo } from '../../services/apiService';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';

const Contact = () => {
  const [contactInfo, setContactInfo] = useState([]);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    getContactInfo().then(setContactInfo);
  }, []);

  const handleSubmit = (formData) => {
    setFeedback(`Thanks, ${formData.name || 'customer'}! Message sent to our support team.`);
  };

  return (
    <section>
      <h2>Contact</h2>
      <p>Contact details are loaded from mocked API data.</p>

      <ContactInfo items={contactInfo} />

      <ContactForm onSubmit={handleSubmit} />

      {feedback && <p style={{ marginTop: '1rem', color: '#0f766e' }}>{feedback}</p>}
    </section>
  );
};

export default Contact;
