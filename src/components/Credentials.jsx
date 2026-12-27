import { certification as c, education } from '../data/credentialsData';

export default function Credentials() {
  return (
    <section id="credentials" className="creds">
      <div className="wrap">
        <div className="cert">
          <h2>{c.name.replace(' –', '\u00a0–')}</h2>
          <p>
            Issued by {c.issuer} in {c.year}. Certificate ID {c.id}.
          </p>
          {c.url && (
            <a className="btn" href={c.url} target="_blank" rel="noopener noreferrer">
              Verify certificate
            </a>
          )}
        </div>
        <div className="edu">
          <h2>Education</h2>
          {education.map((e) => (
            <div key={e.degree}>
              <h3>{e.degree}</h3>
              <p>{e.place}</p>
              <p>
                {e.year}, {e.score}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
