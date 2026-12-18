import React, { useState } from 'react';
import ImageCarousel from './ImageCarousel';

const PROJECTS = [
  {
    id: '01',
    title: 'Scrooge Banking CRM',
    subtitle: 'AI-assisted banking CRM on AWS',
    description: 'A cloud-native CRM for bank relationship managers, built as microservices on AWS. Beyond managing clients, accounts and transactions, it drafts nightly AI portfolio reviews with Amazon Bedrock, turns after-hours client calls into prioritised tasks, automates KYC checks with Textract, and keeps a tamper-proof audit trail. Load-tested to zero errors with 100 concurrent agents and 1.5 million transactions.',
    year: '2026',
    images: [],
    stack: [
      { label: 'Backend', pills: ['Python', 'FastAPI', 'PostgreSQL'] },
      { label: 'Frontend', pills: ['React', 'TypeScript'] },
      { label: 'AWS', pills: ['ECS Fargate', 'Lambda', 'Aurora', 'Step Functions', 'Cognito'] },
      { label: 'AI', pills: ['Bedrock', 'Transcribe', 'Textract'] },
      { label: 'DevOps', pills: ['Terraform', 'GitHub Actions', 'k6'] },
    ],
    link: null,
    wip: false,
  },
  {
    id: '02',
    title: 'FairSeat',
    subtitle: 'Concert ticketing that never sells a seat twice',
    description: 'A concert-ticketing platform of 7 microservices in Go, Node.js and Python, built for the rush when thousands of fans want the same seats. A virtual waiting room, atomic seat holds and payment sagas mean no seat is sold twice and every purchase ends in a ticket or a refund. Fans can resell tickets at face value, and cancelled shows refund everyone exactly once. Deployed to Kubernetes via Argo CD, traced with OpenTelemetry and chaos-tested under k6 load.',
    year: '2026',
    images: [],
    stack: [
      { label: 'Backend', pills: ['Go', 'Node.js', 'Python', 'Stripe'] },
      { label: 'Frontend', pills: ['React', 'TypeScript'] },
      { label: 'Data', pills: ['PostgreSQL', 'Redis', 'RabbitMQ'] },
      { label: 'DevOps', pills: ['Kubernetes', 'Argo CD', 'GitLab CI', 'Vault'] },
      { label: 'Observability', pills: ['OpenTelemetry', 'Grafana', 'Jaeger'] },
      { label: 'Testing', pills: ['k6', 'Chaos Mesh', 'Playwright'] },
    ],
    link: null,
    wip: false,
  },
  {
    id: '03',
    title: 'Tariff Calculator',
    subtitle: 'Cloud-ready full-stack system',
    description: 'Developed a full-stack tariff calculation platform using React and Spring Boot microservices. Built scalable REST APIs and containerised services with Docker.',
    year: '2025',
    images: [],
    stack: [
      { label: 'Frontend', pills: ['React'] },
      { label: 'Backend', pills: ['Java', 'Spring Boot'] },
      { label: 'DevOps', pills: ['Docker', 'AWS'] },
    ],
    link: null,
    wip: false,
    featured: true,
    chefSpecial: true,
  },
  {
    id: '04',
    title: 'NASA Space Apps Challenge',
    subtitle: 'AirQ — location-based air quality monitoring',
    description: 'Built a full-stack app integrating NASA TEMPO APIs, ground sensors, and weather datasets into a unified pipeline with a geospatial dashboard.',
    year: '2025',
    images: [
      '/img/project4-2.webp',
      '/img/project4-3.webp',
    ],
    stack: [
      { label: 'Frontend', pills: ['React'] },
      { label: 'Backend', pills: ['Node.js', 'SQLite'] },
    ],
    link: null,
    wip: false,
  },
  {
    id: '05',
    title: 'Plotwise',
    subtitle: 'Event decoration visualisation mobile app',
    description: 'Built a mobile app using Expo to help users visualise decorations in their own spaces.',
    year: '2026',
    images: [
      '/img/project2-1.webp',
      '/img/project2-2.webp',
    ],
    stack: [
      { label: 'Frontend', pills: ['React Native', 'Expo'] },
      { label: 'Backend', pills: ['JavaScript'] },
    ],
    link: null,
    wip: false,
  },
  {
    id: '06',
    title: 'NUS Health Hack 2025',
    subtitle: 'Surgipedia — surgical media transcription',
    description: 'Designed a speech-to-text and image-to-text mockup for surgical research workflows.',
    year: '2025',
    images: [
      '/img/project1-2.webp',
      '/img/project1-3.webp',
      '/img/project1-4.webp',
      '/img/project1-5.webp',
    ],
    stack: [
      { label: 'Frontend', pills: ['Figma', 'React', 'Tailwind CSS'] },
      { label: 'Backend', pills: ['Deno'] },
    ],
    link: null,
    wip: false,
  },
  {
    id: '07',
    title: 'EntrepreNO',
    subtitle: 'Telegram bot for filtering spammy outreach on LinkedIn',
    description: 'Built a Telegram bot to analyse LinkedIn connection requests and messages, flagging spammy or low-signal outreach using rule-based filtering and text heuristics.',
    year: '2026',
    images: [],
    stack: [
      { label: 'Backend', pills: ['Python'] },
      { label: 'Tools', pills: ['Telegram Bot API'] },
    ],
    link: null,
    wip: false,
  },
  {
    id: '08',
    title: 'QAI Ventures Hackathon',
    subtitle: 'Quantum + ML fraud detection',
    description: 'Explored fraud detection using quantum computing and machine learning with Qiskit, focusing on feasibility and real-world applications.',
    year: '2025',
    images: [],
    stack: [
      { label: 'Tech', pills: ['Python', 'Qiskit', 'Machine Learning'] },
    ],
    link: null,
    wip: false,
  },
  {
    id: '09',
    title: 'Portfolio Website',
    subtitle: 'This very site',
    description: 'A brunch-themed personal portfolio with interactive menu UI and editorial typography.',
    year: '2026',
    images: [],
    stack: [
      { label: 'Frontend', pills: ['React'] },
    ],
    link: null,
    wip: false,
  },
];

export default function Projects() {
  const [expandedId, setExpandedId] = useState('01');
  const toggle = id => setExpandedId(prev => prev === id ? null : id);

  return (
    <section id="projects" className="projectsSection">
      <div className="projectsInner">
        <div
          className="projectsMenuFrame"
          style={{ '--menu-frame-img': `url(${process.env.PUBLIC_URL}/img/menu.webp)` }}
        >
          <header className="projectsHeader">
            <p className="projectsEyebrow">Seasonal Menu · 2026</p>
            <div className="projectsTitleRow">
              <span className="projectsTitleRule" />
              <h2 className="projectsTitle">Chef's Specialties</h2>
              <span className="projectsTitleRule" />
            </div>
            <p className="projectsSubtitle">a curated selection of recent work</p>
          </header>

          <div className="menuList">
            {PROJECTS.map(project => (
              <article
                key={project.id}
                className={`menuItem${project.images.length > 0 ? ' menuItem--withImages' : ''}${expandedId === project.id ? ' isOpen' : ''}`}
              >
                <button
                  type="button"
                  className="menuItemHeader"
                  onClick={() => toggle(project.id)}
                  aria-expanded={expandedId === project.id}
                >
                  <span className="menuItemNumber">{project.id}</span>
                  <span className="menuItemTitleGroup">
                    <span className="menuItemTitle">{project.title}</span>
                    {project.wip && <span className="menuItemWip">In progress</span>}
                  </span>
                  <span className="menuItemLeader" aria-hidden="true" />
                  <span className="menuItemYear">{project.year}</span>
                  <span className="menuItemToggle" aria-hidden="true">
                    {expandedId === project.id ? '−' : '+'}
                  </span>
                </button>

                <p className="menuItemSubtitle">{project.subtitle}</p>

                <div className={`menuItemDescWrap${expandedId === project.id ? ' isVisible' : ''}`}>
                  <p className="menuItemDesc">{project.description}</p>
                </div>

                <div className="menuItemBody">
                  <div className="menuItemStack">
                    {project.stack.map(row => (
                      <div key={row.label} className="menuItemStackRow">
                        <span className="menuItemStackLabel">{row.label}</span>
                        <span className="menuItemPills">
                          {row.pills.map(p => (
                            <span key={p} className="menuItemPill">{p}</span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                  {project.images.length > 0 && (
                    <ImageCarousel images={project.images} alt={project.title} />
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="projectsFooter">more dishes coming soon</div>
        </div>
      </div>
    </section>
  );
}
