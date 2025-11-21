import { useEffect, useRef } from 'react'
import './App.css'

const contactLinks = [
  { label: 'Phone', value: '+91 8618153704', href: 'tel:+918618153704' },
  { label: 'Email', value: 'manvithmanu225@gmail.com', href: 'mailto:manvithmanu225@gmail.com' },
  { label: 'LinkedIn', value: '/in/manvith', href: 'https://linkedin.com/in/manvith', external: true },
  { label: 'GitHub', value: '/MANVITH14', href: 'https://github.com/MANVITH14', external: true },
]

const education = [
  {
    title: 'BE in AI & DS',
    school: 'AJ Institute of Engineering & Technology',
    period: 'Expected 2027',
    detail: 'Pursuing Bachelor of Engineering in Artificial Intelligence & Data Science.',
  },
  {
    title: 'PUC',
    school: 'Shree Narayanaguru PU College',
    period: '2021-2023',
    detail: 'Completed Pre-University Course in Science stream.',
  },
]

const skillGroups = [
  { title: 'Programming Languages', items: ['C', 'C++', 'Java', 'Python'] },
  { title: 'Database Management', items: ['DBMS', 'MySQL', 'MongoDB'] },
  { title: 'Data Handling & Visualization', items: ['Excel', 'Power BI', 'Tableau'] },
  { title: 'Web/Frontend', items: ['HTML', 'CSS'] },
]

const projects = [
  {
    title: 'Student Attendance Tracking Website',
    description:
      'A GUI-based tracker built with Tkinter, allowing easy marking, updating, and viewing of attendance records.',
    stack: ['Python', 'Tkinter', 'GUI'],
  },
  {
    title: 'Finding Missing Person Using AI',
    description:
      'Computer vision with age & gender detection to assist in identification.',
    stack: ['Python', 'Computer Vision', 'AI'],
  },
]

const certificates = [
  'NPTEL – The Joy of Computing Using Python',
  'Microsoft – AI Innovation 2025 Challenge , Microsoft Azure Learning Challenge',
  'Great Learning – Artificial Intelligence Project',
  'Coursera – Creating Dashboards and Storytelling with Tableau',
]

const languages = ['ENGLISH', 'KANNADA', 'HINDI', 'TULU']

const achievements = [
  'Successfully developed projects including AI Missing Person Finder and Attendance Tracker Website.',
  'IEEE Member',
]

const Section = ({ eyebrow, title, description, children, className = '' }) => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section ref={sectionRef} className={`section glass-card ${className}`} style={{ opacity: 0, transform: 'translateY(30px)' }}>
      <div className="section-header">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && <h2>{title}</h2>}
          {description && <p className="section-description">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}

const Pill = ({ children }) => (
  <span className="pill">
    <span className="pill-content">{children}</span>
  </span>
)

function App() {
  const objective =
    'To obtain an entry-level position in a forward-thinking organization where I can apply my technical knowledge, develop new skills, and contribute effectively to team and organizational success.'

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <main className="content">
        <section className="hero glass-card animate-in-first">
          <div className="hero-text">
            <p className="eyebrow">Portfolio</p>
            <h1>
              Hi, I&apos;m <span className="gradient-text">MANVITH</span>
            </h1>
            <p className="lead">
              +91 8618153704 ⋄ Mangalore, Haleangadi
            </p>
            <p className="objective">{objective}</p>

            <div className="hero-cta">
              <a className="btn primary" href="mailto:manvithmanu225@gmail.com?subject=Let%27s%20work%20together">
                Get in Touch
              </a>
              <a className="btn ghost" href="https://linkedin.com/in/manvith" target="_blank" rel="noreferrer">
                View LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-grid">
            {contactLinks.map((link, index) => (
              <a
                key={link.label}
                className="contact-card"
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span>{link.label}</span>
                <strong>{link.value}</strong>
              </a>
            ))}
          </div>
        </section>

        <Section eyebrow="EDUCATION" title="Academic Journey">
          <ol className="timeline">
            {education.map((item, index) => (
              <li className="timeline-item" key={item.title} style={{ animationDelay: `${index * 0.15}s` }}>
                <span className="timeline-dot" />
                <div>
                  <div className="timeline-meta">
                    <h3>{item.title}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="timeline-school">{item.school}</p>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section eyebrow="SKILLS" title="Technical Expertise">
          <div className="skills-grid">
            {skillGroups.map((group, groupIndex) => (
              <div
                className="skill-card"
                key={group.title}
                style={{ animationDelay: `${groupIndex * 0.1}s` }}
              >
                <p className="eyebrow">{group.title}</p>
                <div className="pill-row">
                  {group.items.map((item, itemIndex) => (
                    <Pill key={item} style={{ animationDelay: `${(groupIndex * 0.1) + (itemIndex * 0.05)}s` }}>
                      {item}
                    </Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="PROJECTS" title="Featured Projects">
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                className="project-card"
                key={project.title}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="project-head">
                  <p className="eyebrow">Featured</p>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.description}</p>
                <div className="pill-row">
                  {project.stack.map((tech) => (
                    <Pill key={tech}>{tech}</Pill>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section eyebrow="CERTIFICATES" title="Certifications & Learning">
          <ul className="cert-list">
            {certificates.map((certificate, index) => (
              <li
                key={certificate}
                className="cert-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="cert-dot" />
                <p>{certificate}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section className="dual-section">
          <div>
            <p className="eyebrow">LANGUAGE</p>
            <h2>Languages</h2>
            <p className="section-description">Multilingual capabilities for global collaboration.</p>
            <div className="pill-row">
              {languages.map((lang, index) => (
                <Pill key={lang} style={{ animationDelay: `${index * 0.08}s` }}>
                  {lang}
                </Pill>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">ACHIEVEMENTS</p>
            <h2>Achievements</h2>
            <ul className="achievements">
              {achievements.map((item, index) => (
                <li key={item} style={{ animationDelay: `${index * 0.1}s` }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section className="declaration">
          <p className="eyebrow">DECLARATION</p>
          <p className="declaration-text">
            I hereby declare that the above information is accurate to the best of my knowledge and belief.
          </p>
        </Section>
      </main>

      <footer className="footer">
        <p>Designed & built by Manvith • {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
