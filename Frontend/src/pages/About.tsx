import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <h1>About VacationApp</h1>

      <div className="about-card">
        <h2>About the System</h2>
        <p>
          VacationApp is a full-stack vacation management platform where users can browse,
          like, and discover vacation destinations. Administrators can manage the catalog
          and view engagement reports.
        </p>
        <ul>
          <li>Browse vacation packages with filters and pagination</li>
          <li>Like your favorite destinations</li>
          <li>Get AI-powered travel recommendations</li>
          <li>Admin dashboard with likes analytics and CSV export</li>
        </ul>
      </div>

      <div className="about-card">
        <h2>Tech Stack</h2>
        <ul>
          <li><strong>Frontend:</strong> React + TypeScript + Vite</li>
          <li><strong>Backend:</strong> Node.js + Express + TypeScript</li>
          <li><strong>Database:</strong> MySQL</li>
          <li><strong>Auth:</strong> JWT</li>
          <li><strong>AI:</strong> OpenAI GPT-4.1-mini</li>
        </ul>
      </div>

      <div className="about-card">
        <h2>Developer</h2>
        <p><strong>Name:</strong> Doron Prigal</p>
        <p><strong>Course:</strong> Full Stack Development — John Bryce</p>
        <p><strong>Year:</strong> 2026</p>
      </div>
    </div>
  );
}
