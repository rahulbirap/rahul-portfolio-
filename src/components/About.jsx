import { about } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="about wrap">
      <div className="settle">
        <h2>{about.title}</h2>
        <p>
          {about.text
            .split(/\[\[|\]\]/)
            .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
        </p>
      </div>
      <ul className="settle">
        {about.focus.map((f) => (
          <li key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
