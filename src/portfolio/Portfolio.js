import React, { useState, useEffect } from "react";
import Marquee from "../components/Marquee";
import Loading from "../components/Loading";
import axios from "axios";
import Swal from "sweetalert2";
import "bootstrap/dist/css/bootstrap.min.css";

const techImages = [
  { src: "/Pictures/react.png", alt: "React.js" },
  { src: "/Pictures/Net.svg", alt: ".NET" },
  { src: "/Pictures/js.png", alt: "JavaScript" },
  { src: "/Pictures/pgsql.png", alt: "PostgreSQL" },
  { src: "/Pictures/html.png", alt: "HTML5" },
  { src: "/Pictures/css.png", alt: "CSS3" },
  { src: "/Pictures/gitlab.svg", alt: "Git" },
];

const skillGroups = [
  {
    title: "Backend",
    skills: ["C#", ".NET Core", "ASP.NET MVC", "ASP.NET Core", "REST APIs", "Microservices", "Kafka"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Data & DevOps",
    skills: ["PostgreSQL", "SQL", "Docker", "Kubernetes", "CI/CD", "Git"],
  },
  {
    title: "Also",
    skills: ["Python", "DLMS / AMI", "Smart Metering", "Event-Driven Systems"],
  },
];

const experience = [
  {
    title: "Associate Software Engineer",
    company: "Idea Infinity IT Solutions",
    duration: "Jul 2024 – Oct 2026",
    points: [
      "Developed a Smart Metering / Advanced Metering Infrastructure (AMI) solution for CESCOM, covering real-time meter data collection, monitoring and billing workflows.",
      "Built React.js interfaces and .NET Core microservices with Kafka-based event streaming and PostgreSQL storage.",
      "Worked with DLMS meter communication and hardware-integrated systems in a production environment.",
    ],
  },
  {
    title: "Full Stack Intern",
    company: "ProGlobal Software Pvt Ltd",
    duration: "Aug 2023 – Dec 2023",
    points: [
      "Developed full stack web applications using .NET, React.js and PostgreSQL.",
    ],
  },
];

const projects = [
  {
    title: "Smart Metering Solution (CESCOM)",
    tags: ["React.js", ".NET Core", "Kafka", "PostgreSQL", "DLMS"],
    desc: "Advanced Metering Infrastructure for Chamundeshwari Electricity Supply Corporation (CESCOM): web interfaces and backend microservices for real-time smart-meter data collection, monitoring, automated meter reading, accurate billing and energy analytics.",
    link: null,
  },
  {
    title: "WebScraper",
    tags: ["Python", "BeautifulSoup"],
    desc: "Python web-scraping application that extracts and organises internal and external hyperlinks from a user-provided URL, validates them, and presents the results in a structured format for analysis.",
    link: "https://github.com/Pavankumar8002/WebScraper",
  },
  {
    title: "VoiceBot",
    tags: ["Python", "NLP", "Speech Recognition"],
    desc: "Python AI voice assistant with natural voice interaction: speech recognition, NLP-based command understanding, text-to-speech responses, real-time information retrieval and OS-level task automation.",
    link: "https://github.com/Pavankumar8002/VoiceBot",
  },
];

const socials = [
  { href: "mailto:pavankumarpk8002@gmail.com", icon: "fas fa-envelope", label: "Email Pavan Kumar N" },
  {
    href: "https://www.linkedin.com/in/pavan-kumar-n-086677235?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    icon: "fab fa-linkedin",
    label: "Pavan Kumar N on LinkedIn",
  },
  { href: "https://github.com/Pavankumar8002", icon: "fab fa-github", label: "Pavan Kumar N on GitHub" },
  {
    href: "https://www.instagram.com/pavan._.nagaraj_22?igsh=MXQwd3RobnRxN21pMg%3D%3D&utm_source=qr",
    icon: "fab fa-instagram",
    label: "Pavan Kumar N on Instagram",
  },
  { href: "tel:+919739565251", icon: "fas fa-phone", label: "Call Pavan Kumar N" },
];


/* ---------- Hand-drawn doodle accents (inline SVG, decorative) ---------- */
function DoodleSquiggle({ className = "" }) {
  return (
    <svg className={`doodle doodle-squiggle ${className}`} viewBox="0 0 220 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 14 C 30 4, 55 22, 82 12 S 135 4, 162 13 S 205 20, 216 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function DoodleStar({ className = "" }) {
  return (
    <svg className={`doodle doodle-star ${className}`} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <path d="M24 4 L28 19 L44 20 L31 29 L35 44 L24 35 L13 44 L17 29 L4 20 L20 19 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function DoodleSparkle({ className = "" }) {
  return (
    <svg className={`doodle doodle-sparkle ${className}`} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <path d="M24 3 C26 15, 33 22, 45 24 C33 26, 26 33, 24 45 C22 33, 15 26, 3 24 C15 22, 22 15, 24 3 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function DoodleArrow({ className = "" }) {
  return (
    <svg className={`doodle doodle-arrow ${className}`} viewBox="0 0 90 70" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 8 C 34 4, 66 14, 74 48" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 9" />
      <path d="M60 42 L75 52 L80 34" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DoodleCircle({ className = "" }) {
  return (
    <svg className={`doodle doodle-circle ${className}`} viewBox="0 0 200 90" fill="none" aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <path d="M100 8 C 155 4, 196 20, 194 45 C 192 72, 140 86, 92 84 C 42 82, 5 68, 7 42 C 9 16, 62 5, 118 9" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/* Royal geometric pattern band — diamonds & triangles, gold on deep purple */
function RoyalBand() {
  return (
    <div className="royal-band" aria-hidden="true">
      <svg viewBox="0 0 1200 36" preserveAspectRatio="none" focusable="false">
        <defs>
          <pattern id="royalPattern" width="60" height="36" patternUnits="userSpaceOnUse">
            <path d="M30 4 L44 18 L30 32 L16 18 Z" fill="none" stroke="#d4af37" strokeWidth="1.6" />
            <circle cx="30" cy="18" r="3" fill="#e879f9" />
            <path d="M0 36 L12 18 L0 0" fill="none" stroke="#7c3aed" strokeWidth="1.6" />
            <path d="M60 36 L48 18 L60 0" fill="none" stroke="#7c3aed" strokeWidth="1.6" />
            <circle cx="0" cy="18" r="2" fill="#22d3ee" />
            <circle cx="60" cy="18" r="2" fill="#22d3ee" />
          </pattern>
        </defs>
        <rect width="1200" height="36" fill="url(#royalPattern)" />
      </svg>
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="section-heading reveal">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      <DoodleSquiggle className="heading-squiggle" />
    </div>
  );
}

function Portfolio() {
  const [pageLoading, setPageLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const API_BASE_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    let specialDays = {};
    try {
      specialDays = process.env.REACT_APP_SPECIAL_DAYS_JSON
        ? JSON.parse(process.env.REACT_APP_SPECIAL_DAYS_JSON)
        : {};
    } catch (e) {
      console.error("Invalid SPECIAL_DAYS JSON", e);
    }
    const today = new Date().toISOString().split("T")[0];
    const isSpecialDay = Object.values(specialDays).includes(today);
    const delay = isSpecialDay ? 3500 : 900;
    const timer = setTimeout(() => setPageLoading(false), delay);
    return () => clearTimeout(timer);
  }, []);

  /* Scroll-reveal: fade/slide sections in as they enter the viewport */
  useEffect(() => {
    if (pageLoading) return undefined;
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("revealed"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pageLoading]);

  if (pageLoading) return <Loading />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      Swal.fire("All fields are required");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await axios.post(
        `${API_BASE_URL}/PortfolioEnquery/PostPortfolioEnquiry`,
        {
          name: name.substring(0, 36),
          email: email.substring(0, 50),
          message: message.substring(0, 1000),
        }
      );
      setIsSubmitting(false);
      if (res.data?.status === 1) {
        await Swal.fire({
          icon: "success",
          title: "Message Sent",
          text: "Thank you for reaching out. I will get back to you soon.",
          background: "#160a2e",
          color: "#f5efff",
          confirmButtonColor: "#7c3aed",
        });
        setName("");
        setEmail("");
        setMessage("");
      } else {
        Swal.fire("Submission failed");
      }
    } catch {
      setIsSubmitting(false);
      Swal.fire("Server error");
    }
  };

  return (
    <main className="portfolio">
      {/* HERO */}
      <section className="hero" id="home">
        <DoodleStar className="hero-doodle hero-doodle-star" />
        <DoodleSparkle className="hero-doodle hero-doodle-sparkle" />
        <DoodleArrow className="hero-doodle hero-doodle-arrow" />
        <span className="hero-orb hero-orb-violet" aria-hidden="true" />
        <span className="hero-orb hero-orb-gold" aria-hidden="true" />
        <span className="hero-orb hero-orb-cyan" aria-hidden="true" />
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="hero-badge">
                <span className="status-dot" aria-hidden="true" />
                Open to opportunities · Bengaluru, India
              </span>
              <p className="hero-kicker">
                Hello, I&apos;m <span className="doodle-note">nice to meet you</span>
              </p>
              <h1 className="hero-name">
                Pavan Kumar{" "}
                <span className="hero-name-accent">
                  N
                  <DoodleCircle className="name-circle" />
                </span>
              </h1>
              <p className="hero-title">
                Full Stack Developer —{" "}
                <em className="serif-accent">.NET Core</em> &amp;{" "}
                <em className="serif-accent serif-accent-cyan">React</em>
              </p>
              <p className="hero-summary">
                I build scalable, maintainable web applications and event-driven
                microservices. Most recently, I developed smart-metering (AMI)
                systems for CESCOM using React.js, .NET Core, Kafka and PostgreSQL.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary-gradient" href="#projects">
                  View Projects
                </a>
                <a className="btn btn-glass" href="#contact">
                  Contact Me
                </a>
                <a
                  className="btn btn-glass"
                  href="https://github.com/Pavankumar8002"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-github" aria-hidden="true" /> GitHub
                </a>
              </div>
              <ul className="hero-stats" aria-label="Highlights">
                <li>
                  <strong>2+ years</strong>
                  <span>Full stack experience</span>
                </li>
                <li>
                  <strong>AMI / DLMS</strong>
                  <span>Smart metering domain</span>
                </li>
                <li>
                  <strong>Microservices</strong>
                  <span>Kafka · Docker · Kubernetes</span>
                </li>
              </ul>
            </div>
            <div className="col-lg-5 text-center">
              <div className="profile-wrap">
                <DoodleStar className="profile-doodle profile-doodle-star" />
                <DoodleSparkle className="profile-doodle profile-doodle-sparkle" />
                <span className="float-chip float-chip-1" aria-hidden="true">.NET Core</span>
                <span className="float-chip float-chip-2" aria-hidden="true">React.js</span>
                <span className="float-chip float-chip-3" aria-hidden="true">Kafka</span>
              <figure className="profile-frame">
                <img
                  src="/Pictures/profilepic.jpg"
                  alt="Portrait of Pavan Kumar N"
                  className="profile-image img-fluid"
                />
                <figcaption>Full Stack Developer · Bengaluru</figcaption>
              </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <Marquee images={techImages} />
      <RoyalBand />

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="container">
          <SectionHeading eyebrow="Profile" title="About Me" />
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="glass-card about-card reveal">
                <p>
                  I am a Full Stack Developer with experience building production
                  web applications using React.js, .NET Core, C#, JavaScript and
                  PostgreSQL. My recent work focused on smart-metering and
                  hardware-integrated systems — microservices-based architectures,
                  Kafka event streaming, and DLMS meter communication for a
                  government Advanced Metering Infrastructure programme.
                </p>
                <p className="mb-0">
                  I care about clean architecture, reliable APIs and interfaces
                  that stay simple under real operational load. I am based in
                  Bengaluru and hold a B.E. in Computer Science and Engineering
                  from RNS Institute of Technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <div className="container">
          <SectionHeading eyebrow="Expertise" title="Skills &amp; Tools" />
          <div className="row g-4">
            {skillGroups.map((group, groupIndex) => (
              <div className="col-md-6 col-lg-3" key={group.title}>
                <div className={`glass-card skill-group skill-group-${groupIndex + 1} h-100 reveal`}>
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <div className="container">
          <SectionHeading eyebrow="Career" title="Experience" />
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <ol className="timeline">
                {experience.map((exp) => (
                  <li className="timeline-item reveal" key={`${exp.title}-${exp.duration}`}>
                    <div className="glass-card timeline-card">
                      <div className="timeline-head">
                        <div>
                          <h3>{exp.title}</h3>
                          <p className="timeline-company">{exp.company}</p>
                        </div>
                        <span className="timeline-duration">{exp.duration}</span>
                      </div>
                      <ul className="timeline-points">
                        {exp.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <div className="container">
          <SectionHeading eyebrow="Selected Work" title="Projects" />
          <div className="row g-4">
            {projects.map((project, projectIndex) => (
              <div className="col-md-6 col-lg-4" key={project.title}>
                <article className={`glass-card project-card project-card-${projectIndex + 1} h-100 reveal`}>
                  <span className="project-index" aria-hidden="true">
                    {String(projectIndex + 1).padStart(2, "0")}
                  </span>
                  <h3>{project.title}</h3>
                  <ul className="tag-list" aria-label={`Technologies used in ${project.title}`}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <p>{project.desc}</p>
                  {project.link ? (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      View on GitHub <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <span className="project-note">Production system · CESCOM</span>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <RoyalBand />
      <footer className="site-footer" id="contact">
        <DoodleSparkle className="footer-doodle" />
        <div className="container">
          <SectionHeading eyebrow="Get in Touch" title="Contact" />
          <div className="row g-5 align-items-start">
            <div className="col-md-6">
              <h3 className="footer-title">Let&apos;s build something reliable.</h3>
              <p className="footer-text">
                I am open to full stack developer roles in Bengaluru and
                remote-India. The fastest way to reach me is email or LinkedIn.
              </p>
              <p className="footer-email">
                <a href="mailto:pavankumarpk8002@gmail.com">
                  pavankumarpk8002@gmail.com
                </a>
              </p>
              <div className="footer-socials">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={social.label}
                  >
                    <i className={social.icon} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <div className="col-md-6">
              <form
                onSubmit={handleSubmit}
                className="glass-card contact-form reveal"
                aria-label="Send a message to Pavan Kumar N"
              >
                <h3 className="form-title">Send a Message</h3>
                <div className="mb-3">
                  <label className="form-label" htmlFor="contact-name">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    autoComplete="name"
                    value={name}
                    disabled={isSubmitting}
                    onChange={(e) =>
                      setName(e.target.value.replace(/[^A-Za-z\s]/g, ""))
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="contact-email">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    autoComplete="email"
                    value={email}
                    disabled={isSubmitting}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="contact-message">
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-control"
                    rows="4"
                    placeholder="Your Message"
                    value={message}
                    disabled={isSubmitting}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary-gradient w-100"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending…" : "Send Message"}
                </button>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <small>
              © {new Date().getFullYear()} Pavan Kumar N · Full Stack Developer ·
              Bengaluru, India
            </small>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Portfolio;
