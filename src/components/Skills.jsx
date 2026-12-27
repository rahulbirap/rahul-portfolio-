import { aiKeywords, aiSkills, skillGroups } from '../data/skillsData';

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="band">
        <div className="wrap">
          <h2>Gen AI skills, and where I used them</h2>
          <dl className="ai settle">
            {aiSkills.map((s) => (
              <div className="card" key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.use}</dd>
              </div>
            ))}
          </dl>
          <ul className="tech keywords" aria-label="Gen AI keywords">
            {aiKeywords.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap rest">
        <h3>Backend and supporting skills</h3>
        <dl className="settle">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <dt>{g.title}</dt>
              <dd>
                <ul className="tech">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
