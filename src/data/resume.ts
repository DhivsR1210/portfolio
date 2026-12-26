export interface ResumeLink {
  label: string;
  href: string;
  kind: 'linkedin' | 'github' | 'email' | 'phone';
}

export interface EducationEntry {
  institution: string;
  qualification: string;
  details: string[];
}

export interface ExperienceEntry {
  organization: string;
  role: string;
  dates: string;
  location: string;
  points: string[];
}

export interface ProjectEntry {
  name: string;
  subtitle: string;
  teamLabel?: string;
  stack: string[];
  points: string[];
  repository?: string;
  demo?: string;
  image?: string;
}

export interface ResumeData {
  name: string;
  descriptor: string;
  summary: [string, string];
  bookingUrl: string;
  calLink: string;
  links: ResumeLink[];
  education: EducationEntry[];
  skills: { category: string; items: string[] }[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  certificates: { name: string; issuer: string; description: string; url?: string }[];
  achievements: { name: string; detail: string; description: string }[];
  volunteering: { role: string; event: string; description: string }[];
}

export const resume: ResumeData = {
  name: 'Dhivya Ramanujam',
  descriptor: 'Cybersecurity, AI Development and Intelligent Systems • Chennai',
  summary: [
    'I’m a Computer Science (Cyber Security) undergraduate focused on AI engineering and building reliable, practical software. I enjoy turning complex problems and real-world data into clean, dependable solutions that create measurable impact.',
    'My cybersecurity background and internship experience across security, research, and analytics help me approach engineering with a security-minded perspective without losing sight of simplicity. Outside of code, I’ve led teams and managed 4+ events, which shaped how I coordinate timelines, weigh trade-offs, and take ownership of outcomes.',
  ],
  bookingUrl: 'https://cal.com/dhivya-ramanujam-badnkc/30min',
  calLink: 'dhivya-ramanujam-badnkc',
  links: [
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/dhivya-ramanujam-65b300329/',
      kind: 'linkedin',
    },
    { label: 'GitHub', href: 'https://github.com/DhivsR1210', kind: 'github' },
    {
      label: 'dhivyaramanujam10@gmail.com',
      href: 'mailto:dhivyaramanujam10@gmail.com',
      kind: 'email',
    },
    { label: '8056354567', href: 'tel:+918056354567', kind: 'phone' },
  ],
  education: [
    {
      institution: 'Chennai Institute of Technology',
      qualification: 'B.E. in CSE - Cyber Security',
      details: ['2024 - 2028 · Chennai, IN', 'Cumulative GPA: 8.10 / 10'],
    },
    {
      institution: 'St. Joseph of Cluny',
      qualification: 'Higher Secondary (12th) & Secondary (10th, CBSE)',
      details: ['2022 / 2024 · Puducherry, IN', '10th: 83.4%', '12th: 82.4%'],
    },
  ],
  skills: [
    {
      category: 'Cybersecurity',
      items: [
        'Endpoint Security',
        'SIEM',
        'Threat Intelligence (VirusTotal, AbuseIPDB)',
        'MITRE ATT&CK',
        'Incident Response',
        'OT/ICS Security',
      ],
    },
    { category: 'Programming Languages', items: ['Java', 'Python', 'JavaScript', 'SQL'] },
    { category: 'Frameworks & Technologies', items: ['React.js', 'Node.js', 'REST APIs', 'Express.js', 'FastAPI', 'PostgreSQL'] },
    { category: 'Cloud & DevOps', items: ['Azure', 'AWS', 'GitHub Actions'] },
    { category: 'Systems & Concurrency', items: ['Distributed Systems', 'Multithreading', 'Concurrency', 'System Design'] },
    { category: 'AI Engineering & ML', items: ['LLMs', 'Multi-Agent Systems', 'Deep Learning'] },
    { category: 'CS Fundamentals', items: ['Data Structures', 'Computer Networks', 'Operating Systems', 'DBMS', 'OOPs'] },
  ],
  experience: [
    {
      organization: 'Integra',
      role: 'Internet & Network Security Intern',
      dates: '04/2026 - 06/2026',
      location: 'Puducherry, IN',
      points: [
        'Explored centralized security systems to analyze how enterprise endpoints, users, and network infrastructure are managed and monitored through a unified platform. Applied internet and network security practices focused on centralized security management and cloud-based threat mitigation.',
        'Worked with CrowdStrike’s cloud-based security platform to study endpoint protection and incident response workflows.',
      ],
    },
    {
      organization: 'CyberXtron Technology',
      role: 'SOC Analyst Intern',
      dates: '11/2025 - 01/2026',
      location: 'Chennai, IN',
      points: [
        'Monitored security alerts, analyzed network and system logs, and assisted in triaging and investigating potential security incidents.',
        'Applied cybersecurity frameworks including MITRE ATT&CK and threat intelligence feeds to identify, classify, and escalate suspicious activity.',
      ],
    },
    {
      organization: 'Chennai Institute of Technology',
      role: 'Research and Development Intern',
      dates: '05/2025 - 06/2025',
      location: 'Chennai, IN',
      points: [
        'Researched and analyzed endpoint security systems, evaluating protection mechanisms against unauthorized access and evolving cyber threats.',
        'Applied cybersecurity frameworks, encryption techniques, and intrusion detection models to real-world case studies, and authored structured technical reviews in IEEE format.',
      ],
    },
    {
      organization: 'MixndMatch Production',
      role: 'Data Analyst Intern',
      dates: '05/2025 - 06/2025',
      location: 'Remote',
      points: [
        'Utilized Pandas and Excel to analyze datasets, uncover actionable insights, and build dashboards tracking key performance metrics and trends.',
        'Collaborated with senior analysts to refine data collection processes, improving data accuracy and consistency for decision-making.',
      ],
    },
  ],
  projects: [
    {
      name: 'ThreatWatch OT',
      subtitle: 'Asset-Centric Threat Intelligence Platform',
      stack: ['Python', 'Flask', 'SQLite', 'JavaScript', 'Chart.js', 'REST APIs', 'APScheduler'],
      points: [
        'Developed an asset-centric Threat Intelligence Platform correlating 5 threat feeds (AbuseIPDB, VirusTotal, Shodan, CISA ICS, NVD CVE) against organizational IPs, domains, and OT/ICS devices.',
        'Engineered a threat-matching engine that scores severity, visualizes telemetry on an interactive analytics dashboard, and triggers automated alerts.',
      ],
    },
    {
      name: 'Secure Pro',
      subtitle: 'Model Banking Site',
      stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'TailwindCSS', 'Git', 'GitHub'],
      points: [
        'Built a secure banking platform integrating Behaviour-Based Continuous Authentication (BBCA) to dynamically verify users via behavioral biometrics and interaction patterns.',
        'Designed a resilient backend featuring real-time anomaly detection, session protection, and adaptive access policies to prevent credential theft and unauthorized access.',
      ],
    },
    {
      name: 'TRACE',
      subtitle: 'Thermal Risk Attribution & Classification Engine',
      teamLabel: 'SIH PROJECT',
      stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'React-Leaflet', 'Node.js', 'Express', 'PostgreSQL/PostGIS', 'Turf.js'],
      points: [
        'Built a geospatial platform using NASA FIRMS/VIIRS satellite data to analyze thermal anomalies and nearby assets.',
        'Contributed to implementing historical persistence analysis, probable source attribution, anomaly detection, and risk scoring to support thermal risk assessment and decision-making.',
      ],
    },
    {
      name: 'RAKSHA',
      subtitle: 'AI-Driven Multi-Hazard Risk Assessment Platform',
      teamLabel: 'SIH PROJECT',
      stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'React-Leaflet', 'Node.js', 'Express', 'PostgreSQL/PostGIS', 'Turf.js'],
      points: [
        'Built an AI-GIS platform combining Bhuvan, satellite imagery, OSM, population, and terrain data for hazard assessment.',
        'Helped identify vulnerable habitations to estimate disaster impact and recovery needs, and supported a relocation-site ranking model using capacity, safety, accessibility, and proximity scoring.',
      ],
    },
  ],
  certificates: [
    { name: 'Azure Fundamentals (AZ-900)', issuer: 'Microsoft', description: 'Core Azure services, cloud concepts, security, pricing, and AI governance.' },
    { name: 'Claude Certified Architect (CCA)', issuer: 'Anthropic', description: 'Claude architecture certification covering the design of AI-powered systems.' },
    { name: 'CyberOps Associate', issuer: 'Cisco', description: 'Security monitoring, threat detection, incident response, and SOC operations.' },
    { name: 'CCNA: Introduction to Networks', issuer: 'Cisco', description: 'Network fundamentals, IP connectivity, security fundamentals, and automation.' },
    { name: 'Cyber Threat Management', issuer: 'Cisco', description: 'Cybersecurity practices for recognizing, assessing, and responding to threats.' },
    { name: 'Ethical Hacker', issuer: 'Cisco', description: 'Ethical hacking practices for identifying and mitigating security vulnerabilities.' },
  ],
  achievements: [
    {
      name: 'Findheild ’25',
      detail: 'IIIT Hyderabad',
      description: 'Runner-up',
    },
    {
      name: 'Suraksha Cyber Hackathon',
      detail: 'Canara Bank',
      description: 'Finalist',
    },
    {
      name: 'LeetCode',
      detail: 'Top 18% globally',
      description: '600+ solved',
    },
    {
      name: 'CodeChef',
      detail: '100+ solved',
      description: '',
    },
  ],
  volunteering: [
    {
      role: 'Working Committee Member',
      event: 'TEDx (2024)',
      description:
        'Supported cross-team coordination, event planning, and execution.',
    },
    {
      role: 'Event Organiser',
      event: 'Takshashila’25 & Televerse’24',
      description:
        'Led college-wide outreach, promotions, and end-to-end on-ground coordination.',
    },
  ],
};

export const sectionLinks = [
  { id: 'summary', label: 'Summary' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'contact', label: 'Contact' },
] as const;