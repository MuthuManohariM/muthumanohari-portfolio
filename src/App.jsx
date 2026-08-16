import React from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  UserRound,
  X,
  Bot,
  Server,
  Wrench,
  Workflow,
  Award,
} from "lucide-react";

const skills = [
  { title: "Languages", icon: Code2, items: ["Python", "JavaScript", "SQL"] },
  { title: "Frontend", icon: Sparkles, items: ["React JS"] },
  { title: "Backend", icon: Server, items: ["Django REST Framework", "Express JS"] },
  { title: "Database", icon: Database, items: ["PostgreSQL", "MongoDB"] },
  { title: "AI / LLM", icon: Bot, items: ["LangChain", "LangGraph", "Prompt Engineering"] },
  { title: "Tools", icon: Wrench, items: ["Git", "Gitea", "Github"] },
  { title: "Methodologies", icon: Workflow, items: ["Agile", "Scrum", "SDLC"] },
];

const projects = [
  {
    title: "AI Developer Assessment Platform",
    description:
      "AI-powered platform that evaluates developer coding skills and best practices using GPT-4o Mini, LangChain, and LangGraph.",
    tags: ["React.js", "Django", "LangChain", "PostgreSQL"],
    icon: Bot,
  },
  {
    title: "AI-based Web Testing Agent",
    description:
      "Intelligent web testing agent that automates browser interactions, identifies application defects, and generates testing insights.",
    tags: ["React.js", "Django", "Agentic AI", "MCP"],
    icon: Sparkles,
  },
];

const navItems = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleNav = (item) => {
    scrollToSection(item.toLowerCase());
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollToSection("home")}>
            <span className="brand-mark">MM</span>
            <span>Muthu Manohari M</span>
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {navItems.map((item) => (
              <button key={item} onClick={() => handleNav(item)}>{item}</button>
            ))}
          </nav>

          <a className="resume-btn desktop-only" href="/MuthuManohari_SoftwareDeveloper.pdf" download>
            <ArrowDownToLine size={16} />
            Download Resume
          </a>

          <button className="menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><Code2 size={15} /> Software Developer</div>
              <h1>Hi, I'm <span>Muthu Manohari</span></h1>
              <h2>Full Stack Developer <b>|</b> Python Developer <b>|</b> AI Enthusiast</h2>
              <p>
                Building scalable web applications and AI-powered solutions
                with modern technologies.
              </p>

              <div className="hero-tags">
                {["Python", "Django", "React.js", "PostgreSQL", "LangChain"].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>

              <div className="hero-actions">
                <button className="primary-btn" onClick={() => scrollToSection("projects")}>
                  View My Work <ArrowRight size={18} />
                </button>
                <button className="outline-btn" onClick={() => scrollToSection("contact")}>
                  <MessageCircle size={17} /> Contact Me
                </button>
              </div>
            </div>

            {/* <div className="hero-visual">
              <div className="portrait-frame">
                <div className="portrait-placeholder">
                  <div className="portrait-initials">MM</div>
                  <span>Add your photo</span>
                </div>
              </div>
              <div className="code-float"><Code2 size={30} /></div>
              <div className="orbit-dot dot-a" />
              <div className="orbit-dot dot-b" />
            </div> */}
          </div>
        </section>

        <section id="about" className="section">
          <SectionTitle title="About Me" />
          <div className="about-grid">
            <div className="about-copy">
              <div className="section-icon"><UserRound /></div>
              <div>
                <p>
                  Full Stack Developer with <strong>2.6+ years of experience</strong> in designing
                  and developing scalable web applications. Skilled in React.js, Django,
                  Express.js, Python, PostgreSQL, MongoDB, and AI technologies including
                  LLMs, LangChain, and LangGraph.
                </p>
                <p>
                  Experienced in developing AI-powered enterprise applications and scalable
                  full-stack solutions using modern web technologies. Passionate about building
                  intuitive frontend experiences, scalable backend systems, and high-quality
                  software solutions.
                </p>
              </div>
            </div>

            <div className="contact-card">
              <InfoRow icon={Phone} text="+91-9600534589" />
              <InfoRow icon={Mail} text="muthumanohari12@gmail.com" />
              <InfoRow icon={MapPin} text="Chennai, Tamil Nadu, India" />
              <InfoRow icon={CalendarDays} text="Available for opportunities" />
            </div>
          </div>
        </section>

        <section id="skills" className="section section-soft">
          <SectionTitle title="Technical Skills" />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <div className="skill-card" key={title}>
                <div className="skill-heading"><span><Icon size={20} /></span><h3>{title}</h3></div>
                <ul>
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionTitle title="Experience" />
          <div className="experience-card">
            <div className="experience-company">
              {/* <div className="company-logo">tcs</div> */}
              <div>
                <h3>Software Developer</h3>
                <p>Tata Consultancy Services</p>
                <span className="date-pill">Nov 2023 – Present</span>
              </div>
            </div>

            <div className="experience-content">
              <ul>
                <li>Developed and maintained scalable full-stack web applications using React.js, Django, Express.js, Python, PostgreSQL, and MongoDB.</li>
                <li>Designed responsive user interfaces, secure RESTful APIs, and reusable components for seamless frontend-backend integration.</li>
                <li>Developed an AI-powered Developer Assessment Platform using React.js, Django, GPT-4o Mini, LangChain, and LangGraph.</li>
                <li>Built an AI-based Web Testing Agent using React.js, Django, Agentic AI, and MCP to automate browser interactions and identify defects.</li>
                <li>Collaborated in Agile/Scrum environments across requirement analysis, sprint planning, code reviews, and SDLC activities.</li>
                <li>Optimized backend services and database operations using PostgreSQL and MongoDB to improve scalability and performance.</li>
              </ul>
            </div>

            <div className="strengths">
              <h3><Award size={18} /> Strengths</h3>
              {["Leadership", "Collaboration", "Communication", "Multitasking", "Quick Learner"].map((x) => (
                <div className="strength-row" key={x}><CheckCircle2 size={15} /> {x}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section section-soft">
          <SectionTitle title="Projects" />
          <div className="projects-grid">
            {projects.map(({ title, description, tags, icon: Icon }) => (
              <article className="project-card" key={title}>
                <div className="project-preview"><Icon size={54} /><span>AI / Software Project</span></div>
                <div className="project-body">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <button className="project-link">View Project <ExternalLink size={15} /></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <SectionTitle title="Education & Certification" />
          <div className="education-grid">
            <div className="education-card">
              <h3><GraduationCap /> Education</h3>
              <div className="edu-item">
                <strong>Master of Computer Applications (MCA)</strong>
                <span>Sastra Deemed to be University, Tanjore</span>
                <small>2024 – 2026</small>
              </div>
              <div className="edu-item">
                <strong>Bachelor of Computer Applications (BCA)</strong>
                <span>Sastra Deemed to be University, Kumbakonam</span>
                <small>2022 – 2023</small>
              </div>
            </div>

            <div className="education-card certification">
              <h3><Award /> Certification</h3>
              <div className="cert-badge">GH</div>
              <strong>Microsoft GitHub Copilot - GH300</strong>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-soft">
          <SectionTitle title="Let's Connect" />
          <div className="connect-card">
            <div>
              <h3>Let's build something meaningful.</h3>
              <p>
                I'm open to discussing software development, Python, full-stack,
                AI/LLM projects, and new opportunities.
              </p>
            </div>
            <div className="socials">
              <a href="https://github.com/MuthuManohariM" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              {/* <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a> */}
              <a href="mailto:muthumanohari12@gmail.com" aria-label="Email"><Mail /></a>
              <a href="tel:+919600534589" aria-label="Phone"><Phone /></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} Muthu Manohari. All Rights Reserved.</span>
        {/* <spa/n>Built with <Heart size={14} fill="currentColor" /> using React</span> */}
      </footer>
    </div>
  );
}

function SectionTitle({ title }) {
  return <div className="section-title"><span /> <h2>{title}</h2></div>;
}

function InfoRow({ icon: Icon, text }) {
  return <div className="info-row"><Icon size={18} /><span>{text}</span></div>;
}

export default App;