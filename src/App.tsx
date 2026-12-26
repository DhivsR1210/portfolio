import Sidebar from './components/Sidebar';
import {
  AchievementsSection,
  CertificatesSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  SummarySection,
  VolunteeringSection,
} from './components/ResumeSections';
import { resume } from './data/resume';

export default function App() {
  const emailLink = resume.links.find(({ kind }) => kind === 'email');
  const phoneLink = resume.links.find(({ kind }) => kind === 'phone');

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Sidebar />
      <main className="portfolio-sheet" id="main-content">
        <header className="masthead">
          <div className="masthead-topline"><span>Portfolio / Profile</span></div>
          <h1>{resume.name}</h1>
          <p>{resume.descriptor}</p>
        </header>
        <SummarySection />
        <EducationSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertificatesSection />
        <AchievementsSection />
        <VolunteeringSection />
        <ContactSection />
        <footer className="page-footer">
          <span>
            Available for collaboration —{' '}
            {emailLink && <a href={emailLink.href}>{emailLink.label}</a>}
            {' • '}
            {phoneLink && <a href={phoneLink.href}>+91 {phoneLink.label}</a>}
          </span>
          <span>13.0827° N, 80.2707° E</span>
        </footer>
      </main>
    </>
  );
}