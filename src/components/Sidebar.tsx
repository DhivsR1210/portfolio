import { Download, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useEffect, useState } from 'react';
import { sectionLinks } from '../data/resume';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('summary');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.2, 0.5, 1] },
    );

    sectionLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <aside className={`floating-nav${isOpen ? ' is-open' : ''}`}>
      <button
        className="nav-toggle hard-button"
        type="button"
        aria-expanded={isOpen}
        aria-controls="section-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <PanelLeftClose aria-hidden="true" /> : <PanelLeftOpen aria-hidden="true" />}
        <span>{isOpen ? 'Close menu' : 'Open menu'}</span>
      </button>
      {isOpen && (
        <nav className="nav-panel" id="section-navigation" aria-label="Page sections">
          <div className="nav-heading">
            <span className="nav-mark" aria-hidden="true" />
            <span>Dhivya Ramanujam</span>
            <button
              className="nav-close icon-button"
              type="button"
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
            >
              <PanelLeftClose aria-hidden="true" />
            </button>
          </div>
          <p className="nav-caption">Page sections</p>
          <ul className="nav-links">
            {sectionLinks.map(({ id, label }, index) => (
              <li key={id}>
                <a
                  className={activeSection === id ? 'is-active' : ''}
                  href={`#${id}`}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={() => {
                    setActiveSection(id);
                    if (!window.matchMedia('(min-width: 1280px)').matches) setIsOpen(false);
                  }}
                >
                  <span>{label}</span>
                  <span className="nav-index">[{String(index + 1).padStart(2, '0')}]</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="hard-button resume-download nav-download" href="/Dhivya_Ramanujam_Resume.pdf" download>
            <Download aria-hidden="true" />
            Download resume
          </a>
        </nav>
      )}
    </aside>
  );
}