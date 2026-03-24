import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

const Contact = () => {
  const { user } = useAuth();
  const contacts = user?.group?.contacts || [];

  return (
    <div className="contact-container">
      <Navbar />
      <main className="main-content">
        <h1>Contact Information</h1>
        <p className="contact-intro">Reach the captain, vice-captain, or manager directly from one place.</p>

        <div className="contacts-grid">
          {contacts.map((contact, index) => (
            <div key={index} className="contact-card">
              <h3>{contact.role}</h3>
              <h4>{contact.name}</h4>
              <div className="contact-details">
                <p><strong>Phone:</strong> <a href={`tel:${contact.phone}`}>{contact.phone}</a></p>
                <p><strong>College Email:</strong> <a href={`mailto:${contact.collegeEmail}`}>{contact.collegeEmail}</a></p>
                <p><strong>Personal Email:</strong> <a href={`mailto:${contact.personalEmail}`}>{contact.personalEmail}</a></p>
                {contact.twitter && (
                  <p><strong>Twitter:</strong> <a href={contact.twitter} target="_blank" rel="noopener noreferrer">@{contact.twitter.split('/').pop()}</a></p>
                )}
                {contact.linkedin && (
                  <p><strong>LinkedIn:</strong> <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">Profile</a></p>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Contact;
