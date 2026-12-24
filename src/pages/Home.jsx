import { useState } from "react";
import { projects } from "../data/projects.js";
import { certifications } from "../data/certifications.js";
import ProjectCard from "../components/ProjectCard.jsx";
import Lightbox from "../components/Lightbox.jsx";

const skills = [
  ["Languages", ["Java", "Python", "JavaScript", "PHP", "HTML", "CSS"]],
  ["Frameworks", ["Bootstrap", "React.js (Basic)"]],
  ["Database", ["MySQL", "Supabase (PostgreSQL)"]],
  ["Tools", ["Git", "GitHub", "VS Code"]],
  ["Design", ["Figma", "Canva", "Photoshop"]],
  ["Productivity", ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"]],
  ["Testing", ["Manual Testing", "Beta Testing", "Bug Reporting", "ISO 25010 Evaluation"]],
];

const interests = [
  { title: "Music", note: "My go-to way to focus and unwind." },
  { title: "Webnovels and epubs", note: "Fantasy, mystery, and cultivation stories." },
  { title: "Manga and anime", note: "Mostly fantasy and mystery series." },
  { title: "Movies", note: "Fantasy, mystery, Disney, and Marvel films." },
];

export default function Home() {
  const [activeCert, setActiveCert] = useState(null);

  const certImages = certifications
    .filter((c) => c.image)
    .map((c) => ({ src: c.image, alt: c.title }));

  return (
    <main className="container">
      <section className="hero">
        <h1>Jane Ashley "Ash" Candelaria</h1>
        <p>
          BS Information Technology student at Cavite State University,
          interested in web development and QA testing.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View my projects</a>
          <a href="#contact" className="btn btn-outline">Get in touch</a>
        </div>
      </section>

      <section id="about">
        <h2>About</h2>
        <p style={{ maxWidth: "65ch" }}>
          I'm a BS Information Technology student at Cavite State University with
          hands-on experience in web development and software testing. I enjoy
          designing interfaces in Figma, building with HTML, CSS, JavaScript, and
          PHP, and finding bugs through manual and beta testing. I'm looking for an
          internship in QA testing or web development.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        {skills.map(([label, items]) => (
          <div className="skill-row" key={label}>
            <span className="skill-label">{label}</span>
            <div className="tags">
              {items.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      <section id="certifications">
        <h2>Certifications & Badges</h2>
        <div className="cert-grid">
          {certifications.map((c) => {
            const body = (
              <div className="cert-body">
                <span className="cert-meta">
                  <span className="badge">{c.type}</span>
                  <span>{c.year}</span>
                </span>
                <strong>{c.title}</strong>
                <span className="issuer">{c.issuer}</span>
              </div>
            );

            if (c.link) {
              return (
                <a key={c.title} href={c.link} target="_blank" rel="noreferrer" className="cert-card">
                  {c.image && <img src={c.image} alt={c.title} className="cert-img" />}
                  {body}
                </a>
              );
            }

            const imgIndex = certImages.findIndex((img) => img.src === c.image);

            return (
              <div key={c.title} className="cert-card">
                {c.image && (
                  <button
                    type="button"
                    className="cert-img-btn"
                    onClick={() => setActiveCert(imgIndex)}
                    aria-label={`View ${c.title} certificate`}
                  >
                    <img src={c.image} alt={c.title} className="cert-img" />
                  </button>
                )}
                {body}
              </div>
            );
          })}
        </div>

        {activeCert !== null && (
          <Lightbox
            images={certImages}
            index={activeCert}
            onClose={() => setActiveCert(null)}
            onChange={setActiveCert}
          />
        )}
      </section>

      <section id="interests">
        <h2>Interests</h2>
        <div className="interest-grid">
          {interests.map((i) => (
            <div className="interest" key={i.title}>
              <strong>{i.title}</strong>
              <p>{i.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>I'm open to internships in QA testing and web development.</p>
        <div className="hero-actions">
          <a href="mailto:ashleycandelaria0@gmail.com" className="btn btn-primary">Email me</a>
          <a href="https://github.com/Ash-8448" target="_blank" rel="noreferrer" className="btn btn-outline">GitHub</a>
          <a href="https://linkedin.com/in/ashleycandelaria" target="_blank" rel="noreferrer" className="btn btn-outline">LinkedIn</a>
        </div>
      </section>
    </main>
  );
}