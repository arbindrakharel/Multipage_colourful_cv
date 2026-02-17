export default function ProjectCard({ project }) {
  const { title, subtitle, description, role, tech, links } = project;

  return (
    <div className="project">
      <div className="project__top">
        <div>
          <h3>{title}</h3>
          <p className="muted">{subtitle}</p>
        </div>
      </div>

      <p>{description}</p>

      <h4 className="miniTitle">Role</h4>
      <ul className="bullets">
        {role.map((r) => <li key={r}>{r}</li>)}
      </ul>

      <div className="chips">
        {tech.map((t) => <span className="chip" key={t}>{t}</span>)}
      </div>

      <div className="row wrap" style={{ marginTop: 12 }}>
        {links.github && (
          <a className="btn btn--ghost" href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        {links.demo && (
          <a className="btn" href={links.demo} target="_blank" rel="noreferrer">
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
