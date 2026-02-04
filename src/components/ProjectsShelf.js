import React, { useLayoutEffect, useRef } from "https://esm.sh/react@18.3.1";
import gsap from "https://esm.sh/gsap@3.12.5";
import htm from "https://esm.sh/htm@3.1.1";

const html = htm.bind(React.createElement);

export default function ProjectsShelf({ projects }) {
  const shelfRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".book-card",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
        }
      );
    }, shelfRef);

    return () => ctx.revert();
  }, []);

  return html`
    <div ref=${shelfRef} className="projects-shelf">
      ${projects.map(
        (project, index) => html`<article
          key=${project.name}
          className="book-card"
          style=${{ "--book-order": index + 1 }}
        >
          <div className="book-spine">
            <span>${project.name}</span>
          </div>
          <div className="book-cover">
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <button type="button">View case study</button>
          </div>
        </article>`
      )}
    </div>
  `;
}
