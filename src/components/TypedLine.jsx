import { useEffect, useState } from 'react';

// Types "I build ..." and moves through the list, over and over
export default function TypedLine({ items }) {
  const [at, setAt] = useState({ item: 0, n: items[0].length, back: false });
  const text = items[at.item];

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const full = !at.back && at.n === text.length;
    const t = setTimeout(
      () => {
        if (full) setAt({ ...at, back: true });
        else if (at.back && at.n === 0)
          setAt({ item: (at.item + 1) % items.length, n: 0, back: false });
        else setAt({ ...at, n: at.n + (at.back ? -1 : 1) });
      },
      full ? 1900 : at.back ? 28 : 65
    );
    return () => clearTimeout(t);
  }, [at, text, items]);

  return (
    <p className="role typed">
      <span className="sr">I build {items.join(', ')}.</span>
      <span aria-hidden="true">
        I build {text.slice(0, at.n)}
        <i />
      </span>
    </p>
  );
}
