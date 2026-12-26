import Cal from '@calcom/embed-react';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Blocks,
  BookOpenCheck,
  Brain,
  BrainCircuit,
  Cable,
  Cloud,
  CloudCog,
  Code2,
  Crosshair,
  Cpu,
  Database,
  ExternalLink,
  Factory,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MonitorCog,
  Network,
  Phone,
  Radar,
  Siren,
  ShieldCheck,
  Sparkles,
  Trophy,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { FaAws, FaJava } from 'react-icons/fa6';
import {
  SiExpress,
  SiFastapi,
  SiGithubactions,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
} from 'react-icons/si';
import type { IconType } from 'react-icons';
import { resume } from '../data/resume';

const categoryIcons: Record<string, LucideIcon> = {
  Cybersecurity: ShieldCheck,
  'Programming Languages': Code2,
  'Frameworks & Technologies': Layers3,
  'Cloud & DevOps': CloudCog,
  'Systems & Concurrency': Cpu,
  'AI Engineering & ML': BrainCircuit,
  'CS Fundamentals': BookOpenCheck,
};

const technologyIcons: Record<string, IconType> = {
  Java: FaJava,
  Python: SiPython,
  JavaScript: SiJavascript,
  'React.js': SiReact,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql,
  AWS: FaAws,
  'GitHub Actions': SiGithubactions,
};

const conceptIcons: Record<string, LucideIcon> = {
  'Endpoint Security': ShieldCheck,
  SIEM: Radar,
  'Threat Intelligence (VirusTotal, AbuseIPDB)': Activity,
  'MITRE ATT&CK': Crosshair,
  'Incident Response': Siren,
  'OT/ICS Security': Factory,
  SQL: Database,
  'REST APIs': Cable,
  Azure: Cloud,
  'Distributed Systems': Network,
  Multithreading: Workflow,
  Concurrency: Blocks,
  'System Design': Layers3,
  LLMs: BrainCircuit,
  'Multi-Agent Systems': Sparkles,
  'Deep Learning': Brain,
  'Data Structures': Blocks,
  'Computer Networks': Network,
  'Operating Systems': MonitorCog,
  DBMS: Database,
  OOPs: Layers3,
};

const categoryColors: Record<string, string> = {
  Cybersecurity: '#24818a',
  'Programming Languages': '#a45426',
  'Frameworks & Technologies': '#3765a8',
  'Cloud & DevOps': '#d17b21',
  'Systems & Concurrency': '#8052a1',
  'AI Engineering & ML': '#b44157',
  'CS Fundamentals': '#23816f',
};

const technologyColors: Record<string, string> = {
  Java: '#ed8b00',
  Python: '#3776ab',
  JavaScript: '#d8b800',
  'React.js': '#149eca',
  'Node.js': '#339933',
  'Express.js': '#111111',
  FastAPI: '#009688',
  PostgreSQL: '#4169e1',
  AWS: '#ff9900',
  'GitHub Actions': '#2088ff',
};

const conceptColors: Record<string, string> = {
  'Endpoint Security': '#2874a6',
  SIEM: '#2d8061',
  'Threat Intelligence (VirusTotal, AbuseIPDB)': '#c66a2c',
  'MITRE ATT&CK': '#a34242',
  'Incident Response': '#b23b45',
  'OT/ICS Security': '#58743a',
  SQL: '#64748b',
  'REST APIs': '#7756a4',
  Azure: '#0078d4',
  'Distributed Systems': '#2874a6',
  Multithreading: '#ba5b32',
  Concurrency: '#29765f',
  'System Design': '#6253a4',
  LLMs: '#7856a8',
  'Multi-Agent Systems': '#c14a79',
  'Deep Learning': '#2874a6',
  'Data Structures': '#287e7c',
  'Computer Networks': '#388248',
  'Operating Systems': '#6655a7',
  DBMS: '#b46532',
  OOPs: '#914fab',
};

function SkillIcon({ label }: { label: string }) {
  const TechnologyIcon = technologyIcons[label];
  const ConceptIcon = conceptIcons[label] ?? Sparkles;
  return (
    <span className="skill-tag-icon" aria-hidden="true">
      {TechnologyIcon
        ? <TechnologyIcon style={{ color: technologyColors[label] ?? '#111' }} />
        : <ConceptIcon className="skill-concept-icon" style={{ color: conceptColors[label] ?? '#111' }} />}
    </span>
  );
}

function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <header className="section-heading">
      <h2 id={id}>{title}</h2>
    </header>
  );
}

function SectionHeadingWithDescription({ id, title, description }: { id: string; title: string; description: string }) {
  return (
    <div className="split-section-heading">
      <SectionHeading id={id} title={title} />
      <p>{description}</p>
    </div>
  );
}

export function SummarySection() {
  return (
    <section className="summary-section ruled-section" id="summary" aria-labelledby="summary-title">
      <div className="summary-copy">
        <span className="summary-label" id="summary-title">Summary</span>
        <div className="summary-content">
          <img className="summary-photo" src="/DhivyaRamanujam_Picture.jpeg" alt="Dhivya Ramanujam" />
          <div className="summary-text">
            {resume.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="summary-actions">
              <a className="hard-button button-dark" href="#projects">
                View projects <ArrowDownRight aria-hidden="true" />
              </a>
              <a className="hard-button" href="/Dhivya_Ramanujam_Resume.pdf" download>
                Download resume <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="summary-links">
        <p className="eyebrow">Find me online</p>
        <div className="contact-grid">
          {resume.links.map(({ href, kind, label }) => {
            const Icon = kind === 'linkedin' ? Linkedin : kind === 'github' ? Github : kind === 'email' ? Mail : Phone;
            return (
              <a
                className="hard-button contact-link"
                href={href}
                key={kind}
                target={kind === 'linkedin' || kind === 'github' ? '_blank' : undefined}
                rel={kind === 'linkedin' || kind === 'github' ? 'noreferrer' : undefined}
              >
                <Icon aria-hidden="true" />
                <span>{label}</span>
                {(kind === 'linkedin' || kind === 'github') && <ExternalLink className="external-icon" aria-hidden="true" />}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section className="ruled-section content-section education-section" id="education" aria-labelledby="education-title">
      <SectionHeading id="education-title" title="Education" />
      <div className="entry-grid education-grid">
        {resume.education.map((entry, index) => (
          <article className="outlined-entry education-entry" key={entry.institution}>
            <div className="entry-meta"><span>{String(index + 1).padStart(2, '0')}</span><GraduationCap aria-hidden="true" /></div>
            <h3>{entry.institution}</h3>
            <p className="entry-subtitle">{entry.qualification}</p>
            <ul className="inline-details">{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="ruled-section content-section" id="skills" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title="Technical Skills" />
      <div className="entry-grid skill-grid">
        {resume.skills.map(({ category, items }, index) => {
          const CategoryIcon = categoryIcons[category] ?? Code2;
          return (
            <article className="outlined-entry skill-entry" key={category}>
              <div className="skill-card-head">
                <span className="skill-card-index">[{String(index + 1).padStart(2, '0')}]</span>
                <span className="skill-category-icon" style={{ color: categoryColors[category] ?? '#111' }}><CategoryIcon aria-hidden="true" /></span>
              </div>
              <h3>{category}</h3>
              <ul className={`skill-tags${category === 'Cybersecurity' ? ' skill-tags-cyber' : ''}`}>
                {items.map((item) => <li key={item}><SkillIcon label={item} /><span>{item}</span></li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="ruled-section content-section experience-section" id="experience" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" title="Professional Experience" />
      <div className="timeline-list">
        {resume.experience.map((entry, index) => (
          <article className="timeline-entry" key={`${entry.organization}-${entry.role}`}>
            <div className="timeline-body">
              <span className="experience-number">{String(index + 1).padStart(2, '0')}</span>
              <div className="timeline-header">
                <div>
                  <h3>{entry.organization}</h3>
                  <p className="entry-subtitle">{entry.role}<span className="role-location"> · {entry.location}</span></p>
                </div>
                <time>{entry.dates}</time>
              </div>
              <ul className="detail-list">{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section className="ruled-section content-section projects-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title="Projects" />
      <div className="entry-grid project-grid">
        {resume.projects.map((project, index) => (
          <article className={`outlined-entry project-entry${index === 0 ? ' project-featured' : ''}`} key={project.name}>
            <div className="entry-meta"><span>[{String(index + 1).padStart(2, '0')}]</span><span>{index === 0 ? 'Featured project' : 'Project'}</span></div>
            <h3>{project.name}</h3>
            <p className="entry-subtitle">{project.subtitle}</p>
            {project.teamLabel && <p className="team-label">{project.teamLabel}</p>}
            {project.image && <img className="project-image" src={project.image} alt={`${project.name} project preview`} />}
            <ul className="detail-list">{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
            {project.stack.length > 0 && <ul className="technology-tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>}
            {(project.repository || project.demo) && (
              <div className="project-links">
                {project.repository && <a className="hard-button" href={project.repository} target="_blank" rel="noreferrer">Repository <ArrowUpRight aria-hidden="true" /></a>}
                {project.demo && <a className="hard-button" href={project.demo} target="_blank" rel="noreferrer">Demo <ArrowUpRight aria-hidden="true" /></a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function CertificatesSection() {
  return (
    <section className="ruled-section content-section" id="certificates" aria-labelledby="certificates-title">
      <SectionHeadingWithDescription
        id="certificates-title"
        title="Certificates"
        description="Certifications and coursework in cloud, AI, networking and security operations."
      />
      <div className="entry-grid certificate-grid">
        {resume.certificates.map((certificate, index) => (
          <article className="outlined-entry certificate-entry" key={certificate.name}>
            <div className="entry-meta certificate-meta">
              <span className="certificate-index">[{String(index + 1).padStart(2, '0')}]</span>
              <span className="certificate-issuer">{certificate.issuer}</span>
            </div>
            <h3>{certificate.name}</h3>
            <p className="certificate-description">{certificate.description}</p>
            <div className="certificate-divider" />
            <div className="certificate-status"><span>Verified ID status</span><strong>Active</strong></div>
            {certificate.url && (
              <a className="certificate-url" href={certificate.url} target="_blank" rel="noreferrer">
                View certificate <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function AchievementsSection() {
  return (
    <section className="ruled-section content-section" id="achievements" aria-labelledby="achievements-title">
      <SectionHeadingWithDescription
        id="achievements-title"
        title="Achievements"
        description="Awards, hackathon results and competitive programming milestones."
      />
      <div className="achievement-list">
        {resume.achievements.map((achievement) => (
          <article className="achievement-entry" key={achievement.name}>
            <div className="achievement-icon-row">
              <Trophy aria-hidden="true" />
            </div>
            <h3>{achievement.name}</h3>
            <p className="achievement-description">{[achievement.description, achievement.detail].filter(Boolean).join(' · ')}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function VolunteeringSection() {
  return (
    <section className="ruled-section content-section" id="volunteering" aria-labelledby="volunteering-title">
      <SectionHeading id="volunteering-title" title="Volunteering" />
      <div className="entry-grid volunteering-grid">
        {resume.volunteering.map((item, index) => (
          <article className="outlined-entry volunteer-entry" key={item.event}>
            <div className="entry-meta"><span>[{String(index + 1).padStart(2, '0')}]</span><span>Event</span></div>
            <h3>{item.event}</h3>
            <p className="entry-subtitle">{item.role}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section ruled-section" id="contact" aria-labelledby="contact-title">
      {resume.bookingUrl && resume.calLink ? (
        <div className="booking-layout">
          <div className="booking-info">
            <SectionHeading id="contact-title" title="Book a session" />
            <div className="booking-actions">
              <a className="hard-button button-dark" href={resume.bookingUrl} target="_blank" rel="noreferrer">
                Open in external browser <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="hard-button" href="#summary">Back to summary</a>
            </div>
          </div>
          <div className="calendar-frame-outer" aria-label="Cal.com booking calendar">
            <div className="calendar-frame-inner">
              <Cal calLink={resume.calLink} config={{ theme: 'dark' }} style={{ width: '100%', height: '680px', overflow: 'hidden' }} />
            </div>
          </div>
        </div>
      ) : (
        <div>
          <SectionHeading id="contact-title" title="Contact" />
        </div>
      )}
    </section>
  );
}
