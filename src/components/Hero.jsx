import { Download } from 'lucide-react';
import TypedLine from './TypedLine';
import { profile } from '../data/portfolioData';

export default function Hero() {
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('');
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-copy">
          <h1>{profile.name}</h1>
          <p className="job-title">{profile.role}</p>
          <TypedLine items={profile.builds} />
          <p className="lead">{profile.intro}</p>
          <ul className="status">
            {profile.status.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className="actions">
            <a className="btn" href="#work">
              See my projects
            </a>
            <a className="btn line" href={profile.resumeUrl} download>
              <Download size={17} />
              Download resume
            </a>
          </div>
          <p className="links">
            {/* <a href={`mailto:${profile.email}`}>Email</a> */}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            )}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
          </p>
        </div>
        <div className="portrait">
          <div className="frame">
            {profile.photo ? (
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            ) : (
              <span aria-hidden="true">{initials}</span>
            )}
          </div>
          <ul className="tags">
            {profile.photoTags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
