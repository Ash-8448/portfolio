import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const cover = project.images[0];
  const initials = project.title
    .split(":")[0]
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <Link to={`/projects/${project.id}`} className="card">
      {cover ? (
        <img src={cover} alt={project.title} className="card-img" />
      ) : (
        <div className="card-img placeholder">
          <span className="initials">{initials}</span>
          <small>Screenshots coming soon</small>
        </div>
      )}
      <div className="card-body">
        <span className="status">{project.status}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tags">
          {project.tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}