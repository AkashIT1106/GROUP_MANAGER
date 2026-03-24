import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const { members, projects, achievements, domainInfo } = user?.group || {};

  return (
    <div className="home-container">
      <Navbar />

      <main className="main-content">
        <section className="hero-panel">
          <div className="hero-copy">
            <span className="section-badge">IDLE / HOME</span>
            <h1>{user?.group?.groupName}</h1>
            <p className="hero-tagline">{domainInfo?.tagline}</p>
            <p className="hero-description">{domainInfo?.description}</p>
            <div className="hero-meta">
              <div className="meta-card">
                <span>Team ID</span>
                <strong>{user?.group?.teamId}</strong>
              </div>
              <div className="meta-card">
                <span>Members</span>
                <strong>{members?.length || 0}</strong>
              </div>
              <div className="meta-card">
                <span>Live Projects</span>
                <strong>{projects?.ongoing?.length || 0}</strong>
              </div>
            </div>
          </div>

          <div className="focus-card">
            <h2>Domain Focus</h2>
            <div className="focus-list">
              {domainInfo?.focusAreas?.map((area) => (
                <span key={area} className="focus-pill">{area}</span>
              ))}
            </div>
            {domainInfo?.website && (
              <a href={domainInfo.website} target="_blank" rel="noopener noreferrer" className="website-link">
                Visit group site
              </a>
            )}
          </div>
        </section>

        <section className="content-section">
          <h2>Ongoing Projects</h2>
          <div className="projects-grid">
            {projects?.ongoing?.map((project, index) => (
              <div key={index} className="project-card">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-members">{project.members?.join(', ')}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2>Future Projects</h2>
          <div className="projects-grid">
            {projects?.future?.map((project, index) => (
              <div key={index} className="project-card future">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span className="status">{project.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2>Achievements</h2>
          <div className="achievements-grid">
            {achievements?.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
                <span className="date">{new Date(achievement.date).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
