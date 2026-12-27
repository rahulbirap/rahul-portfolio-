import { profile } from '../data/portfolioData';

// The list is printed twice so the loop has no gap
export default function SkillStrip() {
  const list = profile.strip.map((s) => <li key={s}>{s}</li>);
  return (
    <div className="strip">
      <div>
        <ul aria-label="Main skills">{list}</ul>
        <ul aria-hidden="true">{list}</ul>
      </div>
    </div>
  );
}
