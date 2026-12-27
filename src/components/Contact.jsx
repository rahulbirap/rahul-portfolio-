import { useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';


const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copying is blocked in this browser. The address is still on the page to select.
    }
  };

  return (
    <section id="contact" className="wrap contact">
      <div className="contact-main">
        <div>
          <h2>{profile.contactHeadline}</h2>
          <p className="lead">{profile.contactText}</p>
          <div className="actions">
            <a className="btn" href={`mailto:${profile.email}`}>
              <Mail size={17} />
              Email me
            </a>
            <a className="btn line" href={profile.resumeUrl} download>
              <Download size={17} />
              Download resume
            </a>
          </div>
        </div>
        <dl className="card contact-card">
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button
                type="button"
                className="icon-btn"
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span className="sr" role="status">
                {copied ? 'Email address copied' : ''}
              </span>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone}</a>
            </dd>
          </div>
          {profile.linkedin && (
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  {shortUrl(profile.linkedin)}
                </a>
              </dd>
            </div>
          )}
          {profile.github && (
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  {shortUrl(profile.github)}
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </div>
      <div className="contact-end">
        <p>{profile.fullName}</p>
        <a href="#top">Back to top</a>
      </div>
    </section>
  );
}
