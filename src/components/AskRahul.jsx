import { useEffect, useRef, useState } from 'react';
import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { starterQuestions } from '../data/portfolioData';
import { retrieve } from '../services/retrieval';

const welcome = {
  from: 'bot',
  text:
    'Hi! Ask me about my projects, skills or availability. I answer from the information on ' +
    'this website, not from a live AI.',
  chips: starterQuestions
};

function reply(question, askedBefore) {
  const chips = starterQuestions.filter((q) => !askedBefore.includes(q)).slice(0, 3);
  if (/^(hi|hello|hey|namaste|thanks|thank you)\b[\s!.]*$/i.test(question)) {
    return { from: 'bot', text: 'Hello! What would you like to know about my work?', chips };
  }
  const found = retrieve(question);
  if (!found.length) {
    return {
      from: 'bot',
      text:
        'My website does not cover that, so I will not guess. Try one of these, or email me ' +
        'directly.',
      sources: [{ title: 'Contact details', href: '#contact' }],
      chips
    };
  }
  const [first, ...rest] = found;
  return {
    from: 'bot',
    text: first.text,
    items: rest.map((c) => c.text),
    sources: found,
    chips
  };
}

export default function AskRahul() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [log, setLog] = useState([welcome]);
  const [typing, setTyping] = useState(false);
  const timer = useRef(0);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (open && matchMedia('(pointer: fine)').matches) inputRef.current.focus();
  }, [open]);

  // Show the newest question at the top, so a long answer is read from its start
  useEffect(() => {
    if (!open || log.length < 2) return;
    const users = listRef.current.querySelectorAll('.user');
    const last = users[users.length - 1];
    if (last)
      listRef.current.scrollTo({
        top: last.offsetTop - listRef.current.offsetTop - 12,
        behavior: 'smooth'
      });
  }, [log, typing, open]);

  const send = (text) => {
    const question = text.trim();
    if (!question || typing) return;
    const asked = [...log.filter((m) => m.from === 'user').map((m) => m.text), question];
    setLog((l) => [...l, { from: 'user', text: question }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setLog((l) => [...l, reply(question, asked)]);
      setTyping(false);
    }, 600);
  };
  const clear = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setLog([welcome]);
  };
  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };
  const follow = () => {
    if (matchMedia('(max-width: 560px)').matches) setOpen(false);
  };

  return (
    <>
      {open && (
        <div
          className="chat-window"
          role="dialog"
          aria-label="Ask Rahul"
          onKeyDown={(e) => e.key === 'Escape' && close()}
        >
          <div className="chat-head">
            <div>
              <strong>Ask Rahul</strong>
              <p>Portfolio assistant, not a live AI</p>
            </div>
            <button
              className="icon-btn"
              onClick={clear}
              aria-label="Clear chat"
              title="Clear chat"
            >
              <RotateCcw size={18} />
            </button>
            <button
              className="icon-btn"
              onClick={close}
              aria-label="Close chat"
              title="Close chat"
            >
              <X size={20} />
            </button>
          </div>
          <div className="chat-log" ref={listRef} aria-live="polite">
            {log.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>
                <p>{m.text}</p>
                {m.items?.length > 0 && (
                  <ul>
                    {m.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                {m.sources && (
                  <p className="from">
                    {[...new Map(m.sources.map((s) => [s.title, s])).values()].map((s) => (
                      <a key={s.title} href={s.href} onClick={follow}>
                        {s.title}
                      </a>
                    ))}
                  </p>
                )}
              </div>
            ))}
            {typing && (
              <div className="bubble bot typing" aria-label="Typing">
                <i />
                <i />
                <i />
              </div>
            )}
            {!typing && log[log.length - 1].chips?.length > 0 && (
              <div className="chips">
                {log[log.length - 1].chips.map((q) => (
                  <button key={q} onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!typing) {
                send(input);
                setInput('');
              }
            }}
          >
            <input
              id="ask"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Rahul"
              aria-label="Your question"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
      <button
        className="chat-open"
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? 'Close Ask Rahul chat' : 'Open Ask Rahul chat'}
      >
        {open ? <X size={21} /> : <MessageCircle size={21} />}
        <span>Ask Rahul</span>
      </button>
    </>
  );
}
