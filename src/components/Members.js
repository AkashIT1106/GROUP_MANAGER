import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

const Members = () => {
  const { user } = useAuth();
  const members = user?.group?.members || [];

  return (
    <div className="members-container">
      <Navbar />
      <main className="main-content">
        <h1>Team Members</h1>
        <p className="page-intro">Select any member card to open that member&apos;s portfolio or primary profile.</p>

        <div className="members-grid">
          {members.map((member, index) => (
            <a
              key={index}
              className="member-card member-link"
              href={member.portfolio?.portfolioUrl || member.portfolio?.github || member.portfolio?.linkedin || '#'}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={member.photo} alt={member.name} className="member-photo" />
              <div className="member-info">
                <h3>{member.name}</h3>
                <p className="reg-no">{member.regNo}</p>
                <p className="dept">{member.dept}</p>
                <p className="year">{member.year}</p>
                <p className="member-bio">{member.portfolio?.bio}</p>
                <div className="skill-row">
                  {member.portfolio?.skills?.map((skill) => (
                    <span key={skill} className="skill-pill">{skill}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Members;
