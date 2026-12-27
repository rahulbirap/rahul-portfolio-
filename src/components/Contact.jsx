import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* the address is on screen to copy by hand */
    }
  };
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>{profile.contactHeadline}</h2>
        <p className="lead">{profile.contactText}</p>
        <div className="mail">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="btn line" onClick={copy}>
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? 'Email copied' : 'Copy email'}
          </button>
        </div>
        <ul>
          <li>
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone}</a>
          </li>
          {profile.linkedin && (
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          )}
          {profile.github && (
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          )}
          <li>
            <a href={profile.resumeUrl} download>
              Download resume
            </a>
          </li>
          <li>
            <a href="#top">Back to top</a>
          </li>
        </ul>
        <p className="fine">
          {profile.fullName}, {profile.location}
        </p>
      </div>
    </footer>
  );
}
