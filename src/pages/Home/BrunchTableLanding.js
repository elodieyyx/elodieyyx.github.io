import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
const SOCIAL_DATA = [
  { label: 'GitHub',   href: 'https://github.com/rollingchair63',      kind: 'external', icon: '🛠' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/elodieyyx',  kind: 'external', icon: '💬' },
  { label: 'Email me', href: 'mailto:elodieyeung@gmail.com',           kind: 'external', icon: '✉️' },
];

const RESUME_PDF = process.env.PUBLIC_URL + '/assets/resume.pdf';

const ITEMS = [
  {
    key: 'about', section: 'About Me', title: "Hello, I'm Elodie!",
    body: 'A computer science student from SMU who loves crafting meaningful digital experiences. I blend creativity with code to build things people enjoy using. ps. I REALLY REALLY LOVE DUMPLINGS 🥟.',
    tags: [], imageSrc: '/img/food/dumplings.webp', imageAlt: 'Dumplings', scrollTo: null,
  },
  {
    key: 'skills', section: 'Skills', title: 'What I bring to the table!',
    body: 'A mix of technical skills and soft skills, with a dash of creativity and a sprinkle of teamwork. I value clear communication and a growth mindset in all my projects :D',
    tags: [],
    skillGroups: [
      { label: 'Programming Languages',  items: ['C', 'Java', 'JavaScript', 'SQL', 'CSS'] },
      { label: 'Libraries & Frameworks', items: ['React', 'Spring Boot', 'Node.js', 'Tailwind CSS'] },
      { label: 'Tools & Platforms',      items: ['GitHub', 'Figma', 'Expo'] },
    ],
    imageSrc: '/img/food/takoyaki.webp', imageAlt: 'Takoyaki', scrollTo: null,
  },
  {
    key: 'links', section: 'Resume', title: "Here's my recipe!",
    body: 'All my experience, served on one page — download or view it fresh.',
    tags: [], imageSrc: '/img/food/tiramisu.webp', imageAlt: 'Tiramisu', scrollTo: null,
  },
  {
    key: 'projects', section: 'Projects', title: "Things I've cooked!",
    body: 'Projects built from hackathons or from a random lightbulb moment 💡 — a taste of what I can do!',
    tags: [],
    imageSrc: '/img/food/matcha.webp', imageAlt: 'Strawberry Matcha', scrollTo: 'projects',
  },
  {
    key: 'socials', section: 'Socials', title: 'Send your compliments to the chef!',
    body: 'The chef accepts compliments, collabs, and critique. Drop by, say hi, leave a five-star review.',
    tags: [], imageSrc: '/img/food/croissant.webp', imageAlt: 'Croissant', scrollTo: null,
  },
];

// Auto-spin speed in degrees per second
const AUTO_SPIN_SPEED = 6;
// Friction: velocity multiplied by this each frame (0-1, closer to 1 = more glide)
const FRICTION = 0.94;

export default function BrunchTableLanding() {
  const navigate = useNavigate();
  const rootRef  = useRef(null);
  const modalRef = useRef(null);

  // ── Spin state ──────────────────────────────────────────────────────
  const angleRef     = useRef(0);
  const velRef       = useRef(0);
  const isDragging   = useRef(false);
  const hasMoved     = useRef(false);
  const lastAngle    = useRef(0);
  const lastTime     = useRef(0);
  const rafRef       = useRef(null);
  const tableRef     = useRef(null);
  const scrollLockY  = useRef(0);
  const pointerStart = useRef({ x: 0, y: 0 });

  // ── UI state ────────────────────────────────────────────────────────
  const [activeKey,   setActiveKey]   = useState(null);
  const cursorRef   = useRef(null);
  const ringRef     = useRef(null);
  const ringPosRef  = useRef({ x: 0, y: 0 });
  const [cursorHover, setCursorHover] = useState(false);


  const activeItem = ITEMS.find(i => i.key === activeKey) ?? null;

  // ── Animation loop ──────────────────────────────────────────────────
  useEffect(() => {
    let lastTs = performance.now();

    function tick(ts) {
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;

      if (!isDragging.current) {
        velRef.current *= FRICTION;
        const autoContrib = AUTO_SPIN_SPEED * dt;
        angleRef.current += velRef.current + autoContrib;
      }

      tableRef.current?.style.setProperty('--table-angle', `${angleRef.current % 360}deg`);
      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // ── Helper: get pointer angle relative to table center ─────────────
  function getPointerAngle(e) {
    const el = tableRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI);
  }

  // ── Drag handlers — attached to the spinner wrapper ─────────────────
  const onPointerDown = useCallback(e => {
    if (activeKey) return;
    isDragging.current = true;
    hasMoved.current   = false;
    pointerStart.current = { x: e.clientX, y: e.clientY };
    lastAngle.current  = getPointerAngle(e);
    lastTime.current   = performance.now();
    velRef.current     = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }, [activeKey]);

  const onPointerMove = useCallback(e => {
    if (!isDragging.current) return;
    const now     = performance.now();
    const current = getPointerAngle(e);
    let delta = current - lastAngle.current;
    if (delta >  180) delta -= 360;
    if (delta < -180) delta += 360;
    const dx = e.clientX - pointerStart.current.x;
    const dy = e.clientY - pointerStart.current.y;
    if (Math.hypot(dx, dy) > 8) hasMoved.current = true;
    angleRef.current += delta;
    const dtMs = now - lastTime.current;
    if (dtMs > 0) velRef.current = delta / (dtMs / 16.67);
    lastAngle.current = current;
    lastTime.current  = now;
  }, []);

  const onPointerUp = useCallback(e => {
    isDragging.current = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  // ── Cursor tracking ─────────────────────────────────────────────────
  useEffect(() => {
    const onMove = e => {
      const ring = ringPosRef.current;
      ring.x += (e.clientX - ring.x) * 0.12;
      ring.y += (e.clientY - ring.y) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top  = `${e.clientY}px`;
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.x}px`;
        ringRef.current.style.top  = `${ring.y}px`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!activeKey || !modalRef.current) return;
    modalRef.current.querySelector('.brunchModalClose')?.focus();
  }, [activeKey]);

  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    if (!activeKey) {
      return undefined;
    }

    scrollLockY.current = window.scrollY;
    body.classList.add('brunch-modal-open');
    html.classList.add('brunch-modal-open');
    body.style.position = 'fixed';
    body.style.top = `-${scrollLockY.current}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';

    return () => {
      body.classList.remove('brunch-modal-open');
      html.classList.remove('brunch-modal-open');
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      window.scrollTo(0, scrollLockY.current);
    };
  }, [activeKey]);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setActiveKey(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleOverlayClick = useCallback(e => {
    if (e.target === e.currentTarget) setActiveKey(null);
  }, []);

  const handleDishClick = useCallback(item => {
    setActiveKey(prev => prev === item.key ? null : item.key);
  }, []);

  const handleScrollCta = useCallback(targetId => {
    setActiveKey(null);
    setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  }, []);

  const onLinkClick = useCallback(link => {
    if (link.kind === 'route') navigate(link.href);
    else window.open(link.href, '_blank', 'noopener,noreferrer');
  }, [navigate]);

  return (
    <section
      className={`brunchRoot${activeKey ? ' isModalOpen' : ''}`}
      ref={rootRef}
      aria-label="Brunch table landing"
    >
      {/* Portalled to <body> so it sits above every section, not just this one */}
      {createPortal(
        <>
          <div className="brunchCursor"     aria-hidden="true" ref={cursorRef} style={{ left: 0, top: 0 }} />
          <div className="brunchCursorRing" aria-hidden="true" ref={ringRef}
            style={{ left: 0, top: 0, '--ringScale': cursorHover ? 1.6 : 1 }} />
        </>,
        document.body
      )}

      <header className="brunchHeader">
        <div className="brunchHeaderLeft">
          <strong>Elodie Yeung</strong>
          Portfolio — 2026
        </div>
        <div className="brunchHeaderHint" aria-hidden="true">
          drag to spin · click to explore
        </div>
      </header>

      <div className="brunchScene">

        {/* ── Spinning table wrapper ─────────────────────────────────── */}
        <div
          ref={tableRef}
          className={`brunchTableSpinner${activeKey ? ' isBlurred' : ''}`}
          style={{ transform: 'rotate(var(--table-angle, 0deg))' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          role="application"
          aria-label="Spin the menu table"
        >
          <div className="brunchTable">
            <div className="brunchCenterText" aria-hidden="true"
              style={{ transform: 'translate(-50%, -50%) rotate(calc(var(--table-angle, 0deg) * -1))' }}>
              <h1>Today&apos;s Menu</h1>
              <p>A little something about me</p>
            </div>

            <div className="brunchDishes" aria-label="Menu items">
              {ITEMS.map(item => (
                <button
                  key={item.key}
                  type="button"
                  className={`brunchDish brunchDish--${item.key}${activeKey === item.key ? ' isActive' : ''}`}
                  onPointerDown={e => {
                    if (e.target.closest('.brunchDishImg, .brunchDishFallback')) {
                      e.stopPropagation();
                      hasMoved.current = false;
                      isDragging.current = false;
                      velRef.current = 0;
                    }
                  }}
                  onClick={e => {
                    if (!e.target.closest('.brunchDishImg, .brunchDishFallback')) return;
                    handleDishClick(item);
                  }}
                  onPointerEnter={() => setCursorHover(true)}
                  onPointerLeave={() => setCursorHover(false)}
                  aria-label={`${item.section}: ${item.title}`}
                  aria-pressed={activeKey === item.key}
                >
                  <span
                    className="brunchDishContent"
                    style={{ transform: 'rotate(calc(var(--table-angle, 0deg) * -1))' }}
                  >
                    <span className="brunchDishArt" aria-hidden="true">
                      {item.imageSrc
                        ? <img
                            className="brunchDishImg"
                            src={item.imageSrc}
                            alt={item.imageAlt || item.section}
                            decoding="async"
                          />
                        : <span className="brunchDishFallback" />}
                    </span>
                    <span className="brunchDishTag">
                      {item.section}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>{/* end brunchTableSpinner */}

        <button
          type="button"
          className="brunchScrollCue"
          onClick={() => handleScrollCta('projects')}
          onPointerEnter={() => setCursorHover(true)}
          onPointerLeave={() => setCursorHover(false)}
          aria-label="Scroll to projects"
        >
          <span>today&apos;s specials below</span>
          <span aria-hidden="true" className="brunchScrollCueArrow">↓</span>
        </button>

      </div>{/* end brunchScene */}

      {/* ── Modal overlay ──────────────────────────────────────────────── */}
      <div
        className={`brunchOverlay${activeItem ? ' isVisible' : ''}`}
        onClick={handleOverlayClick}
        role="dialog"
        aria-modal="true"
        aria-label={activeItem?.section ?? ''}
        aria-hidden={!activeItem}
      >
        <div
          className={`brunchModal${activeItem?.key === 'links' ? ' brunchModal--resume' : ''}`}
          ref={modalRef}
        >
          {activeItem && (
            <div className="brunchModalInner">
              {activeItem.imageSrc && (
                <button
                  className="brunchModalImageBtn"
                  onClick={() => setActiveKey(null)}
                  aria-label="Close"
                  title="Click to close"
                >
                  <img
                    className="brunchModalImage"
                    src={activeItem.imageSrc}
                    alt={activeItem.imageAlt}
                    decoding="async"
                  />
                </button>
              )}

              <div className="brunchModalSection">{activeItem.section}</div>
              <div className="brunchModalTitle">{activeItem.title}</div>
              <div className="brunchModalDivider" />
              <div className="brunchModalBody">{activeItem.body}</div>

              {activeItem.tags?.length > 0 && (
                <div className="brunchModalTags">
                  {activeItem.tags.map(t => <span key={t} className="brunchModalTag">{t}</span>)}
                </div>
              )}

              {activeItem.skillGroups && (
                <div className="brunchModalSkills">
                  {activeItem.skillGroups.map(group => (
                    <div key={group.label} className="brunchModalSkillGroup">
                      <div className="brunchModalSkillLabel">{group.label}</div>
                      <div className="brunchModalSkillPills">
                        {group.items.map(skill => (
                          <span key={skill} className="brunchModalSkillPill">{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeItem.key === 'links' && (
                <div className="brunchResumePreview">
                  <iframe
                    src={`${RESUME_PDF}#toolbar=0&navpanes=0&scrollbar=0`}
                    title="Elodie Yeung — Resume"
                    className="brunchResumeFrame"
                  />
                  <a href={RESUME_PDF} download className="brunchModalCta brunchResumeCta">
                    Download Resume
                  </a>
                </div>
              )}

              {activeItem.key === 'socials' && (
                <div className="brunchModalLinks">
                  {SOCIAL_DATA.map(l => (
                    <button key={l.label} type="button" className="brunchModalLink" onClick={() => onLinkClick(l)}>
                      <span className="brunchModalLinkIcon">{l.icon}</span>
                      {l.label}
                    </button>
                  ))}
                </div>
              )}

              {activeItem.scrollTo && (
                <button className="brunchModalCta" onClick={() => handleScrollCta(activeItem.scrollTo)}>
                  Go to {activeItem.section}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
