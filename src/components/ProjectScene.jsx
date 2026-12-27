// Small looping demos, one per project. They start when scrolled into view.
// Everything shown inside them is sample data.
import { useEffect, useRef, useState } from 'react';

// Moves through phases 0, 1, 2 ... and starts again. "times" is each phase in ms.
function usePhase(times) {
  const ref = useRef(null);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [phase, setPhase] = useState(calm ? times.length - 1 : 0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const look = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), {
      threshold: 0.3
    });
    look.observe(ref.current);
    return () => look.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || calm) return;
    const t = setTimeout(() => setPhase((phase + 1) % times.length), times[phase]);
    return () => clearTimeout(t);
  }, [seen, phase, calm, times]);
  return [ref, phase];
}
const show = (yes) => (yes ? 'on' : 'off');
const lines = (n, hits = []) =>
  Array.from({ length: n }, (_, i) => <i key={i} className={hits.includes(i) ? 'hit' : ''} />);

const ragTimes = [900, 1500, 2100, 3600];
const answer = 'The lease ends on 31 March, with two months of notice.'.split(' ');
function Rag() {
  const [ref, phase] = usePhase(ragTimes);
  return (
    <div className="scene-in s-rag" ref={ref}>
      <div className="sheet">
        <b>lease.pdf</b>
        {lines(13, phase >= 1 ? [4, 5, 9] : [])}
      </div>
      <div className="s-chat">
        <p className="q">When does the lease end?</p>
        <p className={`a ${show(phase >= 2)} ${phase >= 2 ? 'type' : ''}`}>
          {answer.map((w, i) => (
            <span key={i} style={{ '--i': i }}>
              {w}{' '}
            </span>
          ))}
        </p>
        <p className={`src ${show(phase >= 3)}`}>lease.pdf, page 4</p>
      </div>
    </div>
  );
}

const docs = [
  ['Invoice', 'Supplies', '₹48,200'],
  ['Payroll', 'Engineering', '₹3,10,000'],
  ['Contract', 'Research', '₹1,25,000']
];
const extractTimes = [1500, 1500, 1500, 2800];
// Where each file is: already read, being scanned, or waiting underneath
const place = (i, phase) => {
  if (i < phase && i < 2) return 'gone';
  if (i === phase) return 'scan';
  return i > phase ? `wait${i - phase}` : '';
};
function Extract() {
  const [ref, phase] = usePhase(extractTimes);
  return (
    <div className="scene-in s-ext" ref={ref}>
      <div className="stack-docs">
        {docs.map((d, i) => (
          <div
            key={d[0]}
            style={{ zIndex: 3 - i }}
            className={`sheet ${place(i, phase)}`}
          >
            <b>File {i + 1}</b>
            {lines(11)}
          </div>
        ))}
      </div>
      <div className="rows">
        <b>Extracted records</b>
        {docs.map((d, i) => (
          <div key={d[0]} className={show(phase > i)}>
            <strong>{d[0]}</strong>
            <em>{d[2]}</em>
            <span>{d[1]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const portalTimes = [2000, 2000, 2000];
const quarters = [
  { total: '₹12.4L', a: [35, 50, 44, 62, 58], share: '61%', b: [30, 42, 55, 48, 61] },
  { total: '₹15.1L', a: [50, 44, 62, 58, 76], share: '68%', b: [42, 55, 48, 61, 68] },
  { total: '₹18.6L', a: [44, 62, 58, 76, 94], share: '74%', b: [55, 48, 61, 68, 82] }
];
const Bars = ({ values }) => (
  <div className="bars">
    {values.map((v, i) => (
      <i key={i} style={{ transform: `scaleY(${v / 100})` }} />
    ))}
  </div>
);
function Portals() {
  const [ref, phase] = usePhase(portalTimes);
  const q = quarters[phase];
  return (
    <div className="scene-in s-por" ref={ref}>
      <div className="portal">
        <span>Admin portal</span>
        <strong>{q.total}</strong>
        <span>Revenue, all clients</span>
        <Bars values={q.a} />
      </div>
      <div className="portal">
        <span>Client portal</span>
        <strong>{q.share}</strong>
        <span>Target reached</span>
        <Bars values={q.b} />
      </div>
    </div>
  );
}

const scenes = { rag: Rag, extract: Extract, portals: Portals };
export default function ProjectScene({ name }) {
  const Scene = scenes[name];
  if (!Scene) return null;
  return (
    <div className="scene">
      <div aria-hidden="true">
        <Scene />
      </div>
      <p className="fine">Illustration with sample data.</p>
    </div>
  );
}
