import { projects, projectsIntro } from '../data/projectData';
import ProjectScene from './ProjectScene';

// Finds screenshots in src/assets/projects/. The file name is the project's id.
const files = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default'
});
const shots = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path
      .split('/')
      .pop()
      .replace(/\.\w+$/, ''),
    url
  ])
);

const Points = ({ title, items = [] }) =>
  items.length > 0 && (
    <div className="points">
      <h4>{title}</h4>
      <ul>
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );

export default function Projects() {
  return (
    <section id="work" className="work">
      <div className="wrap">
        <h2>{projectsIntro.title}</h2>
        <p className="lead">{projectsIntro.text}</p>
      </div>
      {projects.map((p) => {
        // The demo if the project has one, otherwise its screenshot, otherwise text only
        const media = p.scene ? (
          <ProjectScene name={p.scene} />
        ) : (
          shots[p.id] && (
            <img
              className="shot"
              src={shots[p.id]}
              alt={`Screenshot of ${p.title}`}
              loading="lazy"
            />
          )
        );
        const side = media || p.decisions?.length > 0;
        return (
          <article key={p.id} id={p.id} className="wrap">
            <div className={`project card settle ${side ? '' : 'plain'}`}>
              <div className="project-text">
                <div>
                  <h3>{p.title}</h3>
                  {p.kind && <p className="kind">{p.kind}</p>}
                </div>
                <p className="lead">{p.summary}</p>
                {p.tech?.length > 0 && (
                  <ul className="tech">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                {(p.github || p.live) && (
                  <p className="links">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer">
                        View code
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer">
                        Live demo
                      </a>
                    )}
                  </p>
                )}
                <Points title="What I built" items={p.built} />
              </div>
              {side && (
                <div className="project-side">
                  {media}
                  <Points title="Decisions" items={p.decisions} />
                </div>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
