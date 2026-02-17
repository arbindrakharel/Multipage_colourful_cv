import { cvData } from "../data/cvData";

const skillBars = [
  { name: "Python", level: 85 },
  { name: "JavaScript", level: 70 },
  { name: "Machine Learning", level: 75 },
  { name: "Data Analysis", level: 80 },
  { name: "Git & Tools", level: 70 },
];

export default function Skills() {
  return (
    <section className="page">
      <div className="skillsHeader">
        <h1>My Skills</h1>
        <p className="skillsSub">what I know</p>
      </div>

      <div className="skillsGrid">
        {/* LEFT: Text */}
        <div className="card">
          <h2>Technical skills & learning experience</h2>
          <p className="muted">
            I have hands-on experience with Python-based data analysis, machine learning libraries,
            and core web technologies. I focus on writing clean code and understanding concepts
            rather than relying heavily on frameworks.
          </p>

          <h3 style={{ marginTop: 14 }}>Focus Areas</h3>
          <div className="chips" style={{ marginTop: 10 }}>
            {cvData.interests.map((x) => (
              <span className="chip" key={x}>{x}</span>
            ))}
          </div>
        </div>

        {/* RIGHT: Bars */}
        <div className="card">
          <div className="barList">
            {skillBars.map((s) => (
              <div className="barRow" key={s.name}>
                <div className="barTop">
                  <span className="barName">{s.name}</span>
                  <span className="barPct">{s.level}%</span>
                </div>

                <div className="barTrack">
                  <div className="barFill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>

          <p className="muted" style={{ marginTop: 14 }}>
            Levels are approximate and based on what I can explain and build confidently.
          </p>
        </div>
      </div>
    </section>
  );
}
