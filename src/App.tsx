import { useEffect, useState } from 'react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'
import {
  Award,
  BriefcaseBusiness,
  ExternalLink,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import './App.css'

const RESUME_URL =
  'https://drive.google.com/file/d/16BehrgCwtGhA-VXENc5cRVtOPdBOGzJp/view?usp=sharing'
const CURRENT_YEAR = new Date().getFullYear()

const links = {
  github: 'https://github.com/sudha-koppineedi',
  linkedin: 'https://www.linkedin.com/in/sudha-koppineedi/',
  email: 'https://mail.google.com/mail/?view=cm&fs=1&to=sudhakoppineedi77%40gmail.com',
  codolio: 'https://codolio.com/profile/sudha_k',
}

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
] as const

function GitHubIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .7Z" />
    </svg>
  )
}

function LinkedInIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

const skills = [
  ['Programming Languages', ['Java', 'Python', 'JavaScript']],
  ['Frontend Development', ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Vite']],
  ['Backend Development', ['Node.js', 'Express.js', 'REST APIs', 'Microservices']],
  ['Databases', ['MongoDB', 'MySQL', 'SQL']],
  ['Machine Learning and Data', ['Scikit-learn', 'Pandas', 'Matplotlib', 'XGBoost']],
  ['Quantum Computing', ['Qiskit', 'Qiskit Aer']],
  ['Tools and Platforms', ['Git', 'GitHub', 'Postman', 'VS Code', 'Streamlit']],
] as const

type Project = {
  title: string
  subtitle: string
  date?: string
  description: string
  features: string[]
  technologies: string[]
  github: string
  demo?: string
}

const projects: Project[] = [
  {
    title: 'Eventure',
    subtitle: 'Microservices-Based Event Management Platform',
    date: 'December 2025 – March 2026',
    description:
      'A full-stack event management platform designed to streamline college event organization and participation through role-based access and a microservices architecture.',
    features: [
      'Supports Student, Organizer, and Admin roles',
      'Six microservices connected through a centralized API Gateway',
      '24+ REST API endpoints',
      'JWT authentication and RBAC',
      'Event creation, registrations, notifications, and leaderboard',
    ],
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'REST APIs', 'API Gateway'],
    github: 'https://github.com/sudha-koppineedi/Eventure',
  },
  {
    title: 'Applyly',
    subtitle: 'Job Application Tracker',
    date: 'April 2025 – May 2025',
    description:
      'A responsive job application tracking dashboard that helps users organize, monitor, and manage their job search activities.',
    features: [
      'Dashboard and Kanban-style tracking',
      'Drag-and-drop status updates',
      'Search, filtering, and analytics',
      'Resume management',
      'JSON import and CSV export',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'IndexedDB'],
    github: 'https://github.com/sudha-koppineedi/Applyly',
    demo: 'https://sudha-koppineedi.github.io/Applyly/',
  },
  {
    title: 'Loan Risk Assessment System',
    subtitle: 'Machine Learning-Based Loan Risk Prediction',
    date: 'July 2026 – September 2026',
    description:
      'A machine learning-based loan risk assessment application that analyzes applicant information and predicts loan risk using multiple classification models.',
    features: [
      'Dataset containing 15,000 records',
      'Compared Logistic Regression, Random Forest, and XGBoost',
      'Logistic Regression achieved 82.13% ROC-AUC',
      'Logistic Regression achieved 73.83% recall',
      'Feature engineering for EMI, DTI, and LTV indicators',
    ],
    technologies: ['Python', 'Streamlit', 'Pandas', 'Scikit-learn', 'XGBoost'],
    github: 'https://github.com/sudha-koppineedi/Loan-Risk-Assessment-System',
    demo: 'https://loan-risk-assessment-sudha.streamlit.app/',
  },
  {
    title: 'Quantum Computing Simulator',
    subtitle: 'Interactive Quantum Experimentation Platform',
    date: 'May 2026 – July 2026',
    description:
      'An interactive quantum computing simulator developed during my Quantum Computing Internship. The application enables users to explore fundamental quantum concepts through configurable quantum circuit experiments and probability visualizations.',
    features: [
      'Three interactive quantum experiments',
      'Hadamard, CNOT, and phase gates',
      'Configurable simulation shots',
      'Probability visualizations and experiment summaries',
      'Session history and CSV export',
    ],
    technologies: ['Python', 'Streamlit', 'Qiskit', 'Qiskit Aer'],
    github: 'https://github.com/sudha-koppineedi/Quantum-Computing-Lab',
    demo: 'https://quantum-computing-lab.streamlit.app/',
  },
  {
    title: 'Wanderlust',
    subtitle: 'Airbnb-Inspired Accommodation Listing Platform',
    description:
      'A full-stack CRUD web application inspired by Airbnb, using server-rendered listings and MongoDB-backed data.',
    features: [
      'Create, read, update, and delete listings',
      'RESTful routing',
      'Server-side validation',
      'Error handling',
      'Responsive UI',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    github: 'https://github.com/sudha-koppineedi/WanderLust',
  },
  {
    title: 'AlgoWatch',
    subtitle: 'Coding Contest Tracking Dashboard',
    description:
      'A lightweight web application for tracking upcoming coding contests across popular platforms, with countdowns and direct registration links.',
    features: [
      'Next-contest highlight with live countdown',
      'Upcoming contest listings',
      'Monthly contest calendar',
      'Platform-wise sections',
      'Registration and visit links',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/sudha-koppineedi/AlgoWatch',
    demo: 'https://sudha-koppineedi.github.io/AlgoWatch/',
  },
]

function ExternalLinkIcon({ children, href, className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading reveal">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [nameProgress, setNameProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const updateNameProgress = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setNameProgress(Math.min(window.scrollY / 260, 1))
      })
    }

    updateNameProgress()
    window.addEventListener('scroll', updateNameProgress, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateNameProgress)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] },
    )
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))

    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))
    return () => {
      observer.disconnect()
      revealObserver.disconnect()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app-shell">
      <div className="smoke-layer smoke-layer-one" aria-hidden="true" />
      <div className="smoke-layer smoke-layer-two" aria-hidden="true" />
      <nav className="navbar" aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={closeMenu}>Sudha Rani K.</a>
        <button className="menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={closeMenu}>{label}</a>
          ))}
        </div>
      </nav>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">
            <p className="hello reveal">HELLO, I'M</p>
            <h1 className="hero-name" aria-label="Sudha Rani Koppineedi">
              <span
                className="name-line name-first"
                style={{
                  transform: `translateX(${(1 - nameProgress) * -150}px)`,
                  opacity: 0.88 + nameProgress * 0.12,
                }}
                aria-hidden="true"
              >
                Sudha Rani
              </span>
              <span
                className="name-line name-last"
                style={{
                  transform: `translateX(${(1 - nameProgress) * 150}px)`,
                  opacity: 0.88 + nameProgress * 0.12,
                }}
                aria-hidden="true"
              >
                Koppineedi
              </span>
            </h1>
            <p className="hero-title reveal">Computer Science Undergraduate</p>
            <p className="hero-bio reveal">
              "I'm a Computer Science undergraduate passionate about software development and building practical applications. I enjoy working across the full stack, exploring new technologies, and turning ideas into functional solutions."
            </p>
            <div className="socials reveal" aria-label="Social links">
              <ExternalLinkIcon href={links.linkedin} className="icon-link" ><LinkedInIcon /><span className="sr-only">LinkedIn</span></ExternalLinkIcon>
              <ExternalLinkIcon href={links.github} className="icon-link" ><GitHubIcon /><span className="sr-only">GitHub</span></ExternalLinkIcon>
              <a
  href={links.email} target="_blank" rel="noopener noreferrer"
  className="icon-link"
  aria-label="Email"
>
  <Mail aria-hidden="true" />
</a>
              {/* <a href={links.email} className="icon-link" aria-label="Email"><Mail aria-hidden="true" /></a> */}
            </div>
            <ExternalLinkIcon href={RESUME_URL} className="primary-button resume-button">
              View Resume <ExternalLink size={17} aria-hidden="true" />
            </ExternalLinkIcon>
          </div>

          <aside className="hero-visual reveal" aria-label="Developer technology highlights">
            <div className="hero-orbit orbit-one" aria-hidden="true" />
            <div className="hero-orbit orbit-two" aria-hidden="true" />
            <div className="developer-panel">
              <div className="panel-topbar">
                <span /><span /><span />
                <small>developer.ts</small>
              </div>
              <div className="panel-code" aria-hidden="true">
                <p><span className="code-purple">const</span> developer = {'{'}</p>
                <p className="code-indent">name: <span className="code-green">'Sudha'</span>,</p>
                <p className="code-indent">focus: <span className="code-green">'Software Development'</span>,</p>
                <p className="code-indent">learning: <span className="code-green">'Always'</span></p>
                <p>{'}'}</p>
                <p className="code-cursor">▍</p>
              </div>
            </div>
            <span className="floating-tech tech-java">Java</span>
            <span className="floating-tech tech-react">React</span>
            <span className="floating-tech tech-python">Python</span>
            <span className="floating-tech tech-ml">Machine Learning</span>
          </aside>
        </section>


<section id="about" className="section">
  <SectionHeading eyebrow="01 / INTRODUCTION" title="About Me" />

  <div className="about-card reveal">
    <p>
      I'm a Computer Science and Engineering undergraduate at
      <span> Aditya University</span>, graduating in 2028.
    </p>
    <p>
      I enjoy building practical applications and exploring
      <span> full-stack development</span>, with an interest in
      creating software that solves real-world problems.
    </p>
    <p>
      I'm always looking to improve my technical skills,
      take on new challenges, and grow as a software engineer.
    </p>
  </div>
</section>


        {/* <section id="about" className="section">
          <SectionHeading eyebrow="01 / INTRODUCTION" title="About Me" />
          <div className="about-card reveal">
            <p>I'm currently pursuing my B.Tech in Computer Science and Engineering at <span>Aditya University</span>, with an expected graduation in 2028.</p>
            <p>I have a strong interest in software development, particularly <span>full-stack development</span>. I enjoy building practical applications, understanding how systems work behind the scenes, and exploring technologies that help solve real-world problems.</p>
            <p>Through academic projects, independent development, and internship experience, I have worked with different programming languages, frameworks, databases, and development tools.</p>
            <p>I'm continuously learning, improving my problem-solving abilities, and looking forward to opportunities where I can contribute and grow as a software engineer.</p>
          </div>
        </section> */}
        

        <section id="skills" className="section">
          <SectionHeading eyebrow="02 / EXPERTISE" title="Technical Skills" />
          <div className="skills-grid">
            {skills.map(([category, items]) => (
              <article className="skill-card reveal" key={category}>
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Featured Projects" />
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card reveal" key={project.title}>
                <div className={`project-preview preview-${index + 1}`} aria-hidden="true">
                  <div className="preview-window">
                    <span /><span /><span />
                    <div className="preview-lines"><i /><i /><i /></div>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-number">0{index + 1}</div>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  {project.date && <p className="project-date">{project.date}</p>}
                  <p className="project-description">{project.description}</p>
                  <h4>Key features</h4>
                  <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <div className="tech-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                  <div className="project-actions">
                    <ExternalLinkIcon href={project.github} className="secondary-button"><GitHubIcon />Repository</ExternalLinkIcon>
                    {project.demo && <ExternalLinkIcon href={project.demo} className="primary-button">Live Demo<ExternalLink size={16} /></ExternalLinkIcon>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionHeading eyebrow="04 / EXPERIENCE" title="Experience" />
          <article className="experience-card reveal">
            <div className="experience-marker"><BriefcaseBusiness /></div>
            <div className="experience-main">
              <p className="experience-date">May 7, 2026 – July 7, 2026</p>
              <h3>Quantum Computing Intern</h3>
              <p className="company">SIA Software Innovations Private Limited</p>
              <p>Completed a Quantum Computing Internship focused on understanding quantum computing principles and developing practical quantum simulation applications.</p>
              <ul>
                <li>Studied superposition, entanglement, and interference.</li>
                <li>Explored quantum circuit construction and simulation.</li>
                <li>Worked with Python, Streamlit, Qiskit, and Qiskit Aer.</li>
                <li>Developed a three-experiment interactive quantum simulator.</li>
                <li>Implemented Hadamard, CNOT, and phase gates, configurable shots, visualizations, summaries, session history, and CSV export.</li>
                <li>Independently deployed the application using Streamlit Community Cloud.</li>
              </ul>
              <div className="experience-links">
                <ExternalLinkIcon href="https://github.com/sudha-koppineedi/Quantum-Computing-Lab" className="text-link">Project Repository</ExternalLinkIcon>
                <ExternalLinkIcon href="https://quantum-computing-lab.streamlit.app/" className="text-link">Live Application</ExternalLinkIcon>
                <ExternalLinkIcon href="https://github.com/sudha-koppineedi/Quantum-Computing-Lab/blob/main/QuantumComputing_Certificate.pdf" className="text-link">Internship Certificate</ExternalLinkIcon>
              </div>
            </div>
          </article>
        </section>

        <section id="achievements" className="section">
          <SectionHeading eyebrow="05 / RECOGNITION" title="Achievements & Recognition" />
          <div className="achievement-grid">
            <article className="achievement-card reveal"><Award /><div><p className="achievement-date">January 2026 – March 2026</p><h3>Flipkart Girls Wanna Code (GWC 7.0) – Cohort Scholar</h3><p>Selected among the <strong>Top 200</strong> participants nationwide.</p></div></article>
            <article className="achievement-card reveal"><Award /><div><p className="achievement-date">December 2024 – Present</p><h3>Reliance Foundation Undergraduate Scholar</h3><p>Selected among <strong>5,000</strong> scholars from approximately <strong>100,000</strong> applicants nationwide.</p></div></article>
            <article className="achievement-card reveal"><Award /><div><h3>Problem Solving</h3><p>Solved <strong>700+</strong> coding problems across LeetCode, GeeksforGeeks, and CodeChef.</p><p>LeetCode Rating: <strong>1,372</strong></p></div></article>
          </div>

          <div className="certifications">
            <h2>Certifications</h2>
            <div className="cert-list">
              {['Oracle Certified Foundations Associate – Data Platform (2025)', 'Microsoft Certified: Power Platform Fundamentals', 'Microsoft Office Specialist: Excel Associate (Office 2019)'].map((cert) => (
                <div className="cert-card reveal" key={cert}><span>{cert}</span></div>
              ))}
            </div>
            <ExternalLinkIcon href="https://github.com/sudha-koppineedi/Global-Certifications" className="primary-button">View All Certificates</ExternalLinkIcon>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <SectionHeading eyebrow="06 / CONTACT" title="Let's Connect" />
          <div className="contact-card reveal">
            <p>I'm interested in opportunities where I can contribute, learn, and grow as a software engineer. Recruiters, developers, and collaborators are welcome to connect.</p>
            <div className="contact-grid">
              <a href={links.email} target="_blank" rel="noopener noreferrer"><Mail /><span><small>Email</small>sudhakoppineedi77@gmail.com</span></a>
              <ExternalLinkIcon href={links.linkedin}><LinkedInIcon /><span><small>LinkedIn</small>sudha-koppineedi</span></ExternalLinkIcon>
              <ExternalLinkIcon href={links.github}><GitHubIcon /><span><small>GitHub</small>sudha-koppineedi</span></ExternalLinkIcon>
              <ExternalLinkIcon href={links.codolio}><ExternalLink /><span><small>Codolio</small>sudha_k</span></ExternalLinkIcon>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>Sudha Rani Koppineedi.</span>
        <span>© {CURRENT_YEAR}</span>
        <div>
          <ExternalLinkIcon href={links.github}>GitHub</ExternalLinkIcon>
          <ExternalLinkIcon href={links.linkedin}>LinkedIn</ExternalLinkIcon>
          <a href={links.email} target="_blank" rel="noopener noreferrer">Email</a>
        </div>
      </footer>
    </div>
  )
}

export default App
