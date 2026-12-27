import { experience } from '../data/experienceData';

export default function Experience() {
  return (
    <section id="experience" className="wrap jobs">
      <h2>Experience</h2>
      {experience.map((j) => (
        <article className="card settle" key={j.company}>
          <div>
            <h3>{j.company}</h3>
            <p>{j.role}</p>
            <p>{j.period}</p>
          </div>
          <div>
            {j.ai && <p className="job-ai">{j.ai}</p>}
            <ul>
              {j.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
