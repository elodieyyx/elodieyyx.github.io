import React, { useState } from 'react';

const LOGO_DIR = `${process.env.PUBLIC_URL}/img/experience`;

// Oldest first — stamps fill the card left to right like a real loyalty card.
// `stamp` is the fallback text shown if the logo image is missing.
// `upcoming: true` shows a faint, un-inked slot.
const EXPERIENCES = [
  {
    id: 'gosoft',
    stamp: 'GOSOFT',
    logo: `${LOGO_DIR}/gosoft.webp`,
    company: 'Gosoft Thailand',
    role: 'Software Engineer Intern',
    period: 'May 2026 – Jul 2026',
    location: 'Thailand',
    points: [
      'Modernized a legacy warehouse management system using React and Spring Boot to support order and shipment tracking',
      'Redesigned frontend components and resolved REST API integration issues between frontend and backend',
      'Implemented enterprise SSO by integrating AWS Cognito with Azure Active Directory using OAuth 2.0',
      'Built a Spring Boot authentication service for token exchange, HttpOnly session management, and protected React routes',
    ],
    stack: ['React', 'Spring Boot', 'AWS Cognito', 'Azure AD', 'OAuth 2.0'],
  },
  {
    id: 'sats',
    stamp: 'SATS',
    logo: `${LOGO_DIR}/sats.webp`,
    company: 'SATS Ltd',
    role: 'Software Engineer Intern',
    period: 'Jul 2026 – Jan 2027',
    location: 'Singapore',
    points: [
      'Enhanced an AI QA agent using TypeScript and Chrome Extension APIs to automate test generation and browser interactions',
      'Built reusable CI/CD smoke tests using GitHub Actions to detect dependency-related failures in Dependabot pull requests',
      'Developed and tested an automated PSI email alert system using Azure Functions for airport ground staff',
      'Designed an AI-assisted SDLC workflow and developed multiple agents using Microsoft 365 Agent Builder',
    ],
    stack: ['TypeScript', 'Chrome Extension APIs', 'GitHub Actions', 'Azure Functions', 'M365 Agent Builder'],
  },
  {
    id: 'htx',
    stamp: 'HTX',
    logo: `${LOGO_DIR}/htx.webp`,
    company: 'HTX',
    role: 'AI Research Intern',
    period: 'Incoming',
    location: 'Singapore',
    points: [],
    stack: [],
    upcoming: true,
  },
];

const EARNED = EXPERIENCES.filter(e => !e.upcoming);
const LATEST_EARNED_ID = EARNED[EARNED.length - 1]?.id ?? null;

// Always show a few empty slots so the card reads as "still collecting".
const MIN_SLOTS = 6;
// Small fixed tilts so stamps look hand-pressed but stay stable between renders.
const TILTS = [-8, 5, -3, 9, -6, 3, -10, 6];

function StampFace({ exp, logoFailed, onLogoError }) {
  return (
    <>
      {exp.logo && !logoFailed
        ? <img className="expStampLogo" src={exp.logo} alt="" onError={onLogoError} decoding="async" />
        : <span className="expStampText">{exp.stamp}</span>}
      <span className="expStampYear">
        {exp.upcoming ? 'soon' : exp.period.match(/\d{4}/g)?.pop()}
      </span>
    </>
  );
}

export default function Experience() {
  const [selectedId, setSelectedId] = useState(LATEST_EARNED_ID);
  // `chop` changes on every click so the clicked stamp's animation replays,
  // even when it is clicked twice in a row.
  const [chop, setChop] = useState({ id: null, n: 0 });
  const [failedLogos, setFailedLogos] = useState(() => new Set());

  const selected = EXPERIENCES.find(e => e.id === selectedId) ?? null;
  const emptySlots = Math.max(MIN_SLOTS - EXPERIENCES.length, 1);

  const handleStampClick = id => {
    setSelectedId(id);
    setChop(prev => ({ id, n: prev.n + 1 }));
  };

  const markLogoFailed = id => () =>
    setFailedLogos(prev => new Set(prev).add(id));

  return (
    <section id="experience" className="expSection">
      <div className="expInner">
        <header className="expHeader">
          <p className="expEyebrow">Regulars&apos; Rewards</p>
          <h2 className="expTitle">Loyalty Card</h2>
          <p className="expSubtitle">one stamp for every kitchen I&apos;ve cooked in</p>
        </header>

        <div className="expCard">
          <div className="expCardTop">
            <span className="expCardBrand">Brunch Club · Est. 2024</span>
            <span className="expCardCount">
              {EARNED.length} stamp{EARNED.length === 1 ? '' : 's'} collected
            </span>
          </div>

          <div className="expStamps" role="group" aria-label="Work experience">
            {EXPERIENCES.map((exp, i) => {
              const isChopping = chop.id === exp.id;
              const className = [
                'expStamp',
                exp.upcoming && 'expStamp--upcoming',
                exp.id === selectedId && 'isSelected',
              ].filter(Boolean).join(' ');

              return (
                <button
                  key={exp.id}
                  type="button"
                  className={className}
                  style={{ '--tilt': `${TILTS[i % TILTS.length]}deg` }}
                  onClick={() => handleStampClick(exp.id)}
                  aria-pressed={exp.id === selectedId}
                  aria-controls="exp-detail"
                  aria-label={`${exp.role} at ${exp.company}${exp.upcoming ? ' (upcoming)' : ''}`}
                >
                  <span
                    key={isChopping ? chop.n : 'idle'}
                    className={`expStampInk${isChopping ? ' isChopping' : ''}`}
                  >
                    <StampFace
                      exp={exp}
                      logoFailed={failedLogos.has(exp.id)}
                      onLogoError={markLogoFailed(exp.id)}
                    />
                  </span>
                </button>
              );
            })}
            {Array.from({ length: emptySlots }, (_, i) => (
              <span key={`empty-${i}`} className="expStamp expStamp--empty" aria-hidden="true" />
            ))}

          </div>

          <div className="expCardRule" />

          <div id="exp-detail" className="expDetail" aria-live="polite">
            {selected ? (
              <div key={selected.id} className="expDetailInner">
                <div className="expDetailHead">
                  <h3 className="expDetailRole">{selected.role}</h3>
                  <span className="expDetailPeriod">{selected.period}</span>
                </div>
                <p className="expDetailCompany">
                  {selected.company}{selected.location ? ` · ${selected.location}` : ''}
                </p>
                {selected.points.length > 0 && (
                  <ul className="expDetailPoints">
                    {selected.points.map(p => <li key={p}>{p}</li>)}
                  </ul>
                )}
                {selected.upcoming && (
                  <p className="expDetailEmpty">stamp coming soon ✦</p>
                )}
                {selected.stack.length > 0 && (
                  <div className="expDetailPills">
                    {selected.stack.map(s => <span key={s} className="expDetailPill">{s}</span>)}
                  </div>
                )}
              </div>
            ) : (
              <p className="expDetailEmpty">tap a stamp to see the order</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
