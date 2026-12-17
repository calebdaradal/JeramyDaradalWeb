import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Download, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { cms } from '@/lib/cms'
import { PrototypeCard } from '@/components/prototype-card'
import { PrototypeGallery } from '@/components/prototype-gallery'

const experience = [
  {
    role: 'Application / Software Developer',
    company: 'Blackbear Securities',
    period: 'May 2026 — Present',
    type: 'Full-time',
    details: [
      'Developed the company website and internal administration dashboard with React, TypeScript, Express.js, and MySQL.',
      'Built REST API endpoints and CRUD workflows for content, events, and lead acquisition.',
      'Implemented Microsoft Entra ID single sign-on, backend token validation, claims-based roles, and Microsoft Graph directory lookups.',
      'Contributed to technical documentation, architecture planning, requirements discovery, and client coordination.',
    ],
  },
  {
    role: 'Mobile Application Developer',
    company: 'Inspiro Labs LTD',
    period: 'Sep 2025 — Nov 2025',
    type: 'Project-based',
    details: [
      'Led end-to-end development of a cross-platform Flutter app, establishing its architecture and integrating Supabase PostgreSQL services.',
      'Implemented real-time push notifications with SignalR and built reusable widgets for consistent UI development.',
      'Partnered with designers and clients, refining features through QA feedback in an Agile workflow.',
    ],
  },
  {
    role: 'Front-end Developer',
    company: 'ImperiaTech IT Solutions',
    period: 'Jan 2022 — Mar 2022',
    type: 'Project-based',
    details: ['Built reusable React website components, including calls to action, contact, banner, and about sections.'],
  },
  {
    role: 'Front-end Developer',
    company: 'Klikcamp Inc.',
    period: 'Jun 2021 — Jan 2022',
    type: 'Part-time',
    details: ['Developed the front-end website for the Klikcamp learning management system using React and Vite.'],
  },
]

const skillGroups = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Dart'] },
  { title: 'Frontend & desktop', items: ['React', 'Vite', 'Flutter', 'Tauri 2'] },
  { title: 'Backend & data', items: ['Node.js', 'Express', 'FastAPI', 'MySQL', 'PostgreSQL', 'SQLite'] },
  { title: 'Identity & APIs', items: ['Microsoft Entra ID', 'MSAL', 'Microsoft Graph', 'REST APIs', 'OAuth'] },
  { title: 'Engineering', items: ['API design', 'Testing & QA', 'Code review', 'Validation', 'Technical writing'] },
  { title: 'Applied AI', items: ['AI integrations', 'Prompt engineering', 'AI code review', 'STT / TTS'] },
]

const sectionLinks = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Selected work', '#work'],
  ['Prototypes', '#prototypes'],
  ['Skills', '#skills'],
]

export default async function Page() {
  const prototypes = (await cms.getEntries('prototypes')).filter((entry) => entry.data.status === 'published')

  return (
    <div className="site-shell">
      <aside className="sidebar" aria-label="Site navigation">
        <a className="wordmark" href="#top" aria-label="Jeramy Daradal home">
          <Image src="/Caleb-Image.png" alt="" width={88} height={88} />
          <span>Jeramy Daradal</span>
        </a>
        <div className="sidebar-rule" />
        <p className="sidebar-label">PORTFOLIO</p>
        <nav className="side-nav">
          {sectionLinks.map(([label, href], index) => <a key={href} href={href}><span className="nav-index">0{index + 1}</span>{label}</a>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="availability"><span className="status-dot" /> Open to meaningful opportunities</div>
          <a className="sidebar-email" href="mailto:jeramydaradal@gmail.com">jeramydaradal@gmail.com <ArrowUpRight size={14} /></a>
          <span className="copyright">© 2026 Jeramy Daradal</span>
        </div>
      </aside>

      <main id="top" className="main-content">
        <header className="mobile-header"><a className="wordmark" href="#top"><span className="monogram">JD</span><span>Jeramy Daradal</span></a><a className="mobile-contact" href="mailto:jeramydaradal@gmail.com" aria-label="Email Jeramy"><Mail size={18} /></a></header>
        <section className="hero" id="about">
          <div className="hero-kicker"><span className="kicker-line" /> SOFTWARE DEVELOPER <span className="kicker-divider">/</span> PHILIPPINES</div>
          <h1>Thoughtful software.<br /><span>Built to work.</span></h1>
          <p className="hero-summary">I&apos;m Jeramy Caleb S. Daradal — a full-stack developer who turns complex requirements into reliable, considered digital products.</p>
          <div className="hero-actions"><a className="primary-link" href="mailto:jeramydaradal@gmail.com">Let&apos;s talk <ArrowUpRight size={16} /></a><a className="quiet-link" href="/jeramy-daradal-resume.pdf" download>Download résumé <Download size={15} /></a><a className="quiet-link" href="#experience">Explore my experience <ArrowDown size={15} /></a></div>
          <div className="hero-meta"><span><MapPin size={15} /> Taytay, Rizal, Philippines</span><span className="hero-meta-separator" /><span><span className="status-dot" /> Currently building at Blackbear Securities</span></div>
          <div className="hero-index">PROFILE — 2026</div>
        </section>

        <section className="intro-band" aria-label="Professional summary">
          <div className="intro-label"><Sparkles size={16} /> A little about me</div>
          <p>Computer Science graduate with hands-on experience across web, backend, and mobile development. I care about secure foundations, maintainable code, and making technical decisions that serve the people using the product.</p>
        </section>

        <section className="content-section" id="experience">
          <div className="section-heading"><div><span className="eyebrow">THE PATH SO FAR</span><h2>Experience</h2></div><span className="section-count">04 ROLES</span></div>
          <div className="timeline">
            {experience.map((job) => <article className="experience-item" key={`${job.company}-${job.period}`}>
              <div className="experience-date">{job.period}</div>
              <div className="experience-main"><div className="role-heading"><div><h3>{job.role}</h3><p className="company-name">{job.company}</p></div><span className="work-type">{job.type}</span></div><ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div>
            </article>)}
          </div>
        </section>

        <section className="featured-work" id="work">
          <div className="featured-top"><div><span className="eyebrow">PERSONAL PROJECT</span><h2>Casper</h2></div><span className="project-mark"><Code2 size={19} /> INDEPENDENT BUILD</span></div>
          <p className="project-subtitle">An agentic AI coding assistant, designed for natural, focused collaboration.</p>
          <PrototypeGallery title="Casper" images={['/AIASSISTANT.png']} />
          <div className="casper-panel"><div className="casper-copy"><span className="panel-caption">WHAT I BUILT</span><p>A desktop coding companion with real-time, turn-based conversation and task-specific outputs. Python FastAPI powers a React and Vite interface inside a Tauri 2 application.</p></div><div className="casper-copy"><span className="panel-caption">ENGINEERING NOTES</span><p>Local speech-to-text and text-to-speech, optional online providers, custom AI model integrations, and SQLite for local application data.</p></div></div>
          <div className="tech-list"><span>Python</span><span>FastAPI</span><span>React</span><span>Tauri 2</span><span>SQLite</span><span>STT / TTS</span></div>
        </section>

        <section className="content-section prototypes-section" id="prototypes">
          <div className="section-heading"><div><span className="eyebrow">EXPERIMENTS & EARLY BUILDS</span><h2>Prototypes</h2></div><span className="section-count">{String(prototypes.length).padStart(2, '0')} PROJECTS</span></div>
          <p className="section-intro">Select a project to open its live prototype or browse its app screenshots.</p>
          <div className="prototype-grid">{prototypes.map((prototype) => <PrototypeCard key={prototype.slug} prototype={{ ...prototype.data, slug: prototype.slug, title: prototype.title }} />)}</div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-heading"><div><span className="eyebrow">TOOLS OF THE TRADE</span><h2>Skills & focus</h2></div><span className="section-count">SELECTED CAPABILITIES</span></div>
          <div className="skills-grid">{skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div>
        </section>

        <section className="education-band">
          <div className="education-icon"><GraduationCap size={20} /></div><div><span className="eyebrow">EDUCATION</span><h2>Bachelor of Science in Computer Science</h2><p>Siena College of Taytay <span>·</span> March 2025</p></div>
        </section>
        <section className="certifications"><span className="eyebrow">CONTINUOUS LEARNING</span><p>Software Testing & Validation <span>·</span> Generative AI: Prompt Engineering <span>·</span> Introduction to AI <span>·</span> Python for Data Science, AI & Development</p></section>

        <footer className="footer"><div><span className="eyebrow">HAVE A GOOD PROJECT IN MIND?</span><h2>Let&apos;s make it<br /><span>work beautifully.</span></h2></div><a className="footer-cta" href="mailto:jeramydaradal@gmail.com">Get in touch <ArrowRight size={17} /></a><div className="footer-bottom"><span>© 2026 Jeramy Caleb S. Daradal</span><div><a href="mailto:jeramydaradal@gmail.com">Email</a><a href="https://linkedin.com/in/jeramy-daradal" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><span><BriefcaseBusiness size={13} /> Full-stack · Backend</span></div></div></footer>
      </main>
    </div>
  )
}
