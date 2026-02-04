import React, { useLayoutEffect, useRef } from "https://esm.sh/react@18.3.1";
import gsap from "https://esm.sh/gsap@3.12.5";
import { ScrollTrigger } from "https://esm.sh/gsap@3.12.5/ScrollTrigger";
import htm from "https://esm.sh/htm@3.1.1";
import Hero3D from "./components/Hero3D.js";
import ProjectsShelf from "./components/ProjectsShelf.js";
import { profile } from "./data/profile.js";

const html = htm.bind(React.createElement);
const sections = ["about", "focus", "projects", "publications", "contact"];

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const appRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-pill", {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from([".hero-title", ".hero-subtitle", ".hero-actions"], {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        delay: 0.2,
      });

      gsap.utils.toArray("section").forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        });
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  return html`
    <div className="page" ref=${appRef}>
      <header className="hero">
        <nav className="nav-pill">
          <span>${profile.name}</span>
          <div className="nav-links">
            ${sections.map(
              (section) => html`<a key=${section} href=${`#${section}`}>
                ${section}
              </a>`
            )}
          </div>
          <button type="button">Schedule a consult</button>
        </nav>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">${profile.title}</p>
            <h1 className="hero-title">
              Translating biomolecular breakthroughs into tangible medical impact.
            </h1>
            <p className="hero-subtitle">${profile.summary}</p>
            <div className="hero-actions">
              <button type="button" className="primary">
                View research highlights
              </button>
              <button type="button" className="ghost">Download CV</button>
            </div>
            <div className="hero-metrics">
              <div>
                <h3>12+</h3>
                <p>Clinical collaborations</p>
              </div>
              <div>
                <h3>8 yrs</h3>
                <p>Biotech leadership</p>
              </div>
              <div>
                <h3>24</h3>
                <p>Peer-reviewed papers</p>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <${Hero3D} />
            <div className="hero-overlay">
              <div>
                <span>Concept</span>
                <strong>Adaptive Bio-Systems</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>In clinical validation</strong>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className="section">
        <div className="section-header">
          <h2>About</h2>
          <p>
            I build translational pipelines that bridge advanced biomaterials and
            clinical adoption, with a focus on scalable therapeutic platforms.
          </p>
        </div>
        <div className="about-grid">
          <div className="card">
            <h3>Research ethos</h3>
            <p>
              Collaborative, ethically driven work that advances precision
              medicine and equitable access to treatment.
            </p>
          </div>
          <div className="card">
            <h3>Laboratory leadership</h3>
            <p>
              Leading multidisciplinary teams across wet lab, computational, and
              regulatory groups with structured SOPs.
            </p>
          </div>
          <div className="card">
            <h3>Innovation mindset</h3>
            <p>
              Designing experiments that move seamlessly from proof-of-concept to
              translational readiness.
            </p>
          </div>
        </div>
      </section>

      <section id="focus" className="section">
        <div className="section-header">
          <h2>Core focus areas</h2>
          <p>Strategic capabilities that power clinical-ready biotech programs.</p>
        </div>
        <div className="pill-grid">
          ${profile.focusAreas.map((area) => html`<span key=${area}>${area}</span>`)}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-header">
          <h2>Project bookshelf</h2>
          <p>
            A curated stack of initiatives that combine biomaterials innovation,
            data science, and patient impact.
          </p>
        </div>
        <${ProjectsShelf} projects=${profile.projects} />
      </section>

      <section id="publications" className="section">
        <div className="section-header">
          <h2>Publications & presentations</h2>
          <p>Recent contributions across biomaterials and precision medicine.</p>
        </div>
        <div className="publication-grid">
          ${profile.publications.map(
            (publication) => html`<article
              key=${publication.title}
              className="publication-card"
            >
              <h3>${publication.title}</h3>
              <p>${publication.venue}</p>
            </article>`
          )}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="section-header">
          <h2>Let’s collaborate</h2>
          <p>
            Interested in translational research partnerships or speaking
            engagements? Let’s connect.
          </p>
        </div>
        <div className="contact-card">
          <div>
            <p>Email</p>
            <h3>${profile.contact.email}</h3>
          </div>
          <div>
            <p>Location</p>
            <h3>${profile.contact.location}</h3>
          </div>
          <button type="button" className="primary">Send a message</button>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 ${profile.name}. Precision biotech portfolio.</p>
      </footer>
    </div>
  `;
}
