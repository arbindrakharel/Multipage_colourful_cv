import { cvData } from "../data/cvData";

export default function About() {
  return (
    <section className="page">
      <div className="card">
        <h2>About</h2>
        <p className="muted">
          I am currently pursuing a BSc (Hons) in Computing at Sunway College, Kathmandu,
          affiliated with Birmingham City University (UK). My academic focus includes software
          development, data structures, probability & statistics, and machine learning foundations.
        </p>
      </div>

      <div className="grid2">
        <div className="card">
          <h3>Technical Interests</h3>
          <div className="chips">
            {cvData.interests.map((intrest) => (
              <span className="chip" key={intrest}>{intrest}</span>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>What I’m Building Toward</h3>
          <p className="muted">
            I’m strengthening my foundation in Python and machine learning by building small,
            practical projects and gradually moving toward more advanced ML engineering workflows.
          </p>
          <ul className="bullets">
            <li>Consistent project-based learning</li>
            <li>Clear documentation and GitHub usage</li>
            <li>Focus on explainable fundamentals (not exaggerations)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
