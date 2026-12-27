import { useState } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [mode, setMode] = useState(document.documentElement.dataset.mode || 'light');
  const next = mode === 'light' ? 'dark' : 'light';

  const change = () => {
    const apply = () => {
      document.documentElement.dataset.mode = next;
      flushSync(() => setMode(next));
      try {
        localStorage.setItem('mode', next);
      } catch {
        /* storage blocked: the switch still works */
      }
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || calm) return apply();
    document.startViewTransition(apply);
  };

  return (
    <button
      className="icon-btn"
      onClick={change}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {mode === 'light' ? <Moon size={19} /> : <Sun size={19} />}
    </button>
  );
}
