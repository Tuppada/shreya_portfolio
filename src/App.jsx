import React, { useEffect, useRef, useState } from 'react';
import ServicesSection from './ServicesSection';

const projects = [
  {
    title: 'BookGuard',
    type: 'Website',
    description: 'Distributed transaction integrity & AI travel orchestration platform guaranteeing zero double-bookings across flights, hotels, and transit via Saga rollbacks, PostgreSQL row locks, and SHA-256 idempotency.',
    tech: ['TypeScript', 'React', 'Fastify', 'PostgreSQL', 'AI Agents'],
    repoLink: 'https://github.com/29-codeee/BookGuard',
    demoLink: 'https://book-guard-2exm.vercel.app/',
    icon: '🛡️',
    accent: 'from-sky-500/30 to-cyan-500/20',
  },
  {
    title: 'JSS BitChat',
    type: 'Android App',
    description: 'Offline-first Android Bluetooth LE mesh app & companion web server featuring blind-relay E2EE multi-hop direct and private group chats with member management, live BLE voice calling, campus announcements, study notes, and P2P file transfers.',
    tech: ['Kotlin', 'Jetpack Compose', 'BLE Mesh', 'ECDH + AES-256-GCM', 'Room DB', 'Node.js'],
    repoLink: 'https://github.com/29-codeee/JSS-Bitchat',
    demoLink: null,
    icon: '📡',
    accent: 'from-indigo-500/30 to-blue-500/20',
  },
  {
    title: 'HaemoLink',
    type: 'Website',
    description: 'Emergency blood coordination platform with Dijkstra routing, ABO/Rh compatibility engine, and hospital logistics orchestration.',
    tech: ['Java 17', 'Spring Boot 3', 'React 19', 'MySQL'],
    repoLink: 'https://github.com/29-codeee/HaemoLink',
    demoLink: 'https://haemo-link-sable.vercel.app/',
    icon: '🩸',
    accent: 'from-rose-500/30 to-pink-500/20',
  },
  {
    title: 'MediScan AI',
    type: 'Website',
    description: 'AI-assisted clinical interface interpreting medical prescriptions via Gemini API with structured output and natural language guidance.',
    tech: ['Gemini API', 'React', 'Next.js'],
    repoLink: 'https://github.com/29-codeee/mediscan-2025',
    demoLink: 'https://mediscan-2025.vercel.app/',
    icon: '🩺',
    accent: 'from-emerald-500/30 to-teal-500/20',
  },
  {
    title: 'AgriSense',
    type: 'Website',
    description: 'Data-driven crop recommendation engine helping farmers select optimal crops using soil composition, rainfall, and climate data.',
    tech: ['JavaScript', 'Supabase', 'PostgreSQL'],
    repoLink: 'https://github.com/29-codeee/AgriSense',
    demoLink: 'https://agri-sense-2odi.vercel.app/',
    icon: '🌾',
    accent: 'from-lime-500/30 to-amber-500/20',
  },
  {
    title: 'ZenAI',
    type: 'Website',
    description: 'AI-powered pose tracking and wellness habit coach—runner-up at the 24-hour Navotthana AIML Hackathon for accessible wellness design.',
    tech: ['React', 'MediaPipe Pose', 'AI/ML'],
    repoLink: 'https://github.com/29-codeee/ZenAI',
    demoLink: 'https://yogaguiderr.vercel.app/',
    icon: '🧘',
    accent: 'from-violet-500/30 to-fuchsia-500/20',
  },
];

const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'Website', label: 'Websites' },
  { id: 'Android App', label: 'Apps' },
];

const skills = [
  { category: 'Languages', items: ['Java', 'Kotlin', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SQL'], icon: '🔤' },
  { category: 'Tools & Frameworks', items: ['React', 'Next.js', 'Node.js', 'Fastify', 'Spring Boot', 'Jetpack Compose', 'PostgreSQL', 'Supabase', 'MySQL', 'Docker', 'Tailwind CSS', 'Gemini & Claude API', 'Git & GitHub', 'Android Studio', 'VS Code', 'Cursor'], icon: '🛠️' },
];

const dockItems = [
  { label: 'About', icon: '👤', href: '#about' },
  { label: 'Projects', icon: '💻', href: '#projects' },
  { label: 'What I Do', icon: '⚡', href: '#services' },
  { label: 'Skills', icon: '🧠', href: '#skills' },
  { label: 'Contact', icon: '📬', href: '#contact' },
  { label: 'GitHub', icon: '🐙', href: 'https://github.com/29-codeee' },
  { label: 'LinkedIn', icon: '💼', href: 'https://www.linkedin.com/in/shreya-t-502291334/' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/29-codeee' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shreya-t-502291334/' },
];

function useTilt(maxTilt = 12, maxTranslate = 8) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 2 - 1;
    const py = (y / rect.height) * 2 - 1;
    const rotateY = px * maxTilt;
    const rotateX = -py * maxTilt;
    const tx = px * maxTranslate;
    const ty = py * maxTranslate;
    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${tx}px, ${ty}px, 0)`,
      '--mx': `${x}px`,
      '--my': `${y}px`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0)',
      '--mx': '50%',
      '--my': '50%',
    });
  };

  return { ref, style, handleMove, handleLeave };
}

function TiltDockItem({ item }) {
  const { ref, style, handleMove, handleLeave } = useTilt(18, 6);
  const isExternal = item.href.startsWith('http');
  return (
    <a
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      key={item.label}
      className="dock-item"
      href={item.href}
      aria-label={item.label}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      style={style}
    >
      <span className="dock-icon" aria-hidden="true">{item.icon}</span>
      <span className="dock-label">{item.label}</span>
      <span className="dock-shine" aria-hidden="true" />
    </a>
  );
}

function ProjectCard({ title, type, description, tech, repoLink, demoLink, icon, accent }) {
  const isApp = type === 'Android App';
  return (
    <article className={`card card-flat bg-gradient-to-br ${accent}`}>
      <div>
        <div className="card-header">
          <div className="card-title-group">
            {icon && <span className="card-icon">{icon}</span>}
            <div className="card-title-stack">
              <h3>{title}</h3>
              {type && (
                <span className={`project-type-badge ${isApp ? 'project-type-badge--app' : 'project-type-badge--web'}`}>
                  {type}
                </span>
              )}
            </div>
          </div>
          <div className="card-links">
            {repoLink && repoLink !== '#' && (
              <a href={repoLink} target="_blank" rel="noreferrer">GitHub</a>
            )}
            {demoLink && (
              <a href={demoLink} target="_blank" rel="noreferrer">Live</a>
            )}
          </div>
        </div>
        <p className="card-description">{description}</p>
      </div>
      <div className="tags">
        {tech.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}

function FloatingShape({ className, style, children }) {
  return (
    <div className={`float-shape ${className}`} style={style} aria-hidden="true">
      {children}
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeFilter, setActiveFilter] = useState('all');
  const contactEmail = 'shreyat2936@gmail.com';

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.type === activeFilter);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const heroTilt = useTilt(6, 0);

  return (
    <div className="page-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">AI Product Builder · Full-Stack &amp; Android Developer</p>
          <h1>Shreya T</h1>
        </div>
        <button
          className="theme-toggle"
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </header>

      <main>
        <section
          className="liquid-hero"
          id="hero"
          aria-label="Developer portfolio preview"
          ref={heroTilt.ref}
          onMouseMove={heroTilt.handleMove}
          onMouseLeave={heroTilt.handleLeave}
        >
          <FloatingShape className="shape-cube-1" style={{ top: '8%', left: '6%' }}>
            <div className="cube"><div className="cube-face f-front" /><div className="cube-face f-back" /><div className="cube-face f-right" /><div className="cube-face f-left" /><div className="cube-face f-top" /><div className="cube-face f-bottom" /></div>
          </FloatingShape>
          <FloatingShape className="shape-sphere-1" style={{ top: '14%', right: '10%' }} />
          <FloatingShape className="shape-ring-1" style={{ bottom: '18%', left: '12%' }} />
          <FloatingShape className="shape-pyramid-1" style={{ bottom: '10%', right: '8%' }} />
          <FloatingShape className="shape-cube-2" style={{ top: '52%', left: '4%' }} />
          <FloatingShape className="shape-sphere-2" style={{ top: '60%', right: '4%' }} />

          <div className="liquid-hero__content" style={heroTilt.style}>
            <div className="liquid-dock">
              {dockItems.map((item) => (
                <TiltDockItem key={item.label} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="hero section-card hero-card-3d">
          <div>
            <p className="overline">2nd-year ISE student · JSS Academy of Technical Education, Bengaluru</p>
            <h2>Engineering products with intent. Shipping them with speed.</h2>
            <p className="intro">
              I build thoughtful web, mobile, and AI products that balance technical rigor with clear product vision. My focus spans AI/ML, full-stack &amp; Android development, distributed systems, and product-led thinking.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button">Explore projects</a>
              <a href="#contact" className="text-link">Let's collaborate</a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="hero-panel-card hero-panel-3d">
              <span>AI Product Management</span>
              <p>Long-term goal: transition from engineering into AI product leadership with a strong product vision.</p>
              <div className="hero-panel-stars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-card about-3d">
          <h2>About</h2>
          <p>
            I'm currently in my second year of Information Science Engineering at JSS Academy of Technical Education, Bengaluru.
            I enjoy building full-stack web platforms, offline-first Android apps, solving algorithmic challenges, and shipping AI/ML products that solve real user problems.
          </p>
          <div className="about-grid">
            <div className="stack-card stack-card--1">
              <h3>Focus areas</h3>
              <ul>
                <li>AI/ML research &amp; applied prototyping</li>
                <li>Full-stack web &amp; Android development</li>
                <li>Distributed systems, data structures &amp; algorithms</li>
              </ul>
            </div>
            <div className="stack-card stack-card--2">
              <h3>Vision</h3>
              <p>
                My long-term trajectory is toward AI Product Management — where technical execution, user empathy, and product strategy converge to ship compelling AI-first experiences.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="section-card">
          <div className="section-header section-header--split">
            <div>
              <h2>Projects</h2>
              <p>Selected websites and apps demonstrating technical execution, product thinking, and shipping discipline.</p>
            </div>
            <div className="project-filters" role="tablist" aria-label="Filter projects by platform">
              {projectFilters.map((filter) => {
                const count =
                  filter.id === 'all'
                    ? projects.length
                    : projects.filter((p) => p.type === filter.id).length;
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`project-filter-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    <span>{filter.label}</span>
                    <span className="project-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </section>

        <ServicesSection />

        <section id="skills" className="section-card skills-3d">
          <h2>Skills & Achievements</h2>
          <div className="skills-grid">
            {skills.map((skill, idx) => (
              <div key={skill.category} className={`skill-block skill-3d skill-3d--${idx + 1}`}>
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.category}</h3>
                <div className="skill-chips">
                  {skill.items.map((item) => (
                    <span key={item} className="skill-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="achievement-card achievement-3d" style={{ marginTop: '24px' }}>
            <p className="achievement-title">🏆 Runner-Up, Navotthana 24-hour AIML Hackathon</p>
            <p>Designed and shipped <strong>ZenAI</strong>—an AI pose-tracking wellness prototype—in a compressed sprint, placing 2nd among competing teams for accessibility and product clarity.</p>
          </div>
        </section>

        <section id="contact" className="section-card contact-section contact-simple contact-3d">
          <div className="contact-simple__inner">
            <h2>Get in touch</h2>
            <p className="contact-simple__lede">Have an idea, collaboration, or product challenge? Reach out directly — I usually respond within 48 hours.</p>
            <div className="contact-direct-ctas">
              <a href={`mailto:${contactEmail}?subject=${encodeURIComponent('Portfolio inquiry')}`} className="contact-direct-cta" target="_blank" rel="noreferrer" style={{ maxWidth: '420px', margin: '0 auto' }}>
                <span className="contact-direct-cta__icon">✉️</span>
                <div>
                  <p className="contact-direct-cta__label">Email me</p>
                  <p className="contact-direct-cta__value">{contactEmail}</p>
                </div>
              </a>
            </div>
            <div className="social-links">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} Shreya T · Crafted with React & care.</p>
          <div className="footer-links">
            <a href="https://github.com/29-codeee" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/shreya-t-502291334/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
