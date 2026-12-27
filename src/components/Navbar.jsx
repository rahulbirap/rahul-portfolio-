import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation, profile } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Mark the section being read
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['top', 'about', 'work', 'skills', 'experience', 'contact'].forEach((id) => {
      const el = id === 'top' ? document.querySelector('.hero') : document.getElementById(id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);

  const links = navigation.map((n) => (
    <a
      key={n.href}
      href={n.href}
      aria-current={active === n.href ? 'true' : undefined}
      onClick={() => setOpen(false)}
    >
      {n.label}
    </a>
  ));

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <nav className="nav-links" aria-label="Main">
          {links}
        </nav>
        <div className="nav-tools">
          <ThemeToggle />
          <a className="btn small nav-resume" href={profile.resumeUrl} download>
            Download resume
          </a>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="nav-drawer wrap" aria-label="Mobile">
          {links}
          <a href={profile.resumeUrl} download>
            Download resume
          </a>
        </nav>
      )}
    </header>
  );
}
