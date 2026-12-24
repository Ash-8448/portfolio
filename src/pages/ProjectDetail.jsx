import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects.js";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <main className="container">
        <p>Project not found.</p>
        <Link to="/">Back to home</Link>
      </main>
    );
  }

  return (
    <main className="container detail">
      <a href="/#projects" className="back">← Back to projects</a>
      <div>
        <span className="status">{project.status}</span>
        <h1>{project.title}</h1>
        <p className="role">My role: {project.role}</p>
      </div>

      <p className="lead">{project.description}</p>

      <div className="tags">
        {project.tech.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>

      {(project.links.github || project.links.live) && (
        <div className="detail-links">
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer" className="btn btn-outline">GitHub</a>
          )}
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="btn btn-primary">Live demo</a>
          )}
        </div>
      )}

      <h2 style={{ marginTop: "2.5rem" }}>Screenshots</h2>
      {project.images.length > 0 ? (
        <div className="gallery">
          {project.images.map((src) => (
            <a key={src} href={src} target="_blank" rel="noreferrer">
              <img src={src} alt={`${project.title} screenshot`} />
            </a>
          ))}
        </div>
      ) : (
        <p className="empty-gallery">Screenshots are coming soon.</p>
      )}
    </main>
  );
}