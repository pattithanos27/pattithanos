"use client";

import { useMemo, useState } from "react";
import { filterPortfolioProjects, projects } from "@/data/portfolio";

export function ProjectExplorer() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTechnology, setActiveTechnology] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.category))],
    [],
  );
  const technologies = useMemo(
    () => ["All", ...new Set(projects.flatMap((project) => project.technologyTags))],
    [],
  );
  const filteredProjects = filterPortfolioProjects(
    activeCategory,
    activeTechnology,
  );

  return (
    <section className="project-explorer" aria-label="Portfolio projects">
      <div className="filter-panel">
        <div className="filter-group">
          <h2>Filter by area</h2>
          <div className="filter-options" role="group" aria-label="Filter by area">
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category}
                className={`filter-chip${activeCategory === category ? " is-active" : ""}`}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <h2>Filter by technology or practice</h2>
          <div
            className="filter-options"
            role="group"
            aria-label="Filter by technology or practice"
          >
            {technologies.map((technology) => (
              <button
                aria-pressed={activeTechnology === technology}
                className={`filter-chip${activeTechnology === technology ? " is-active" : ""}`}
                key={technology}
                onClick={() => setActiveTechnology(technology)}
                type="button"
              >
                {technology}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1 ? "project" : "projects"}
      </p>

      {filteredProjects.length > 0 ? (
        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-card" key={project.id}>
              <div className="project-card-topline">
                <span className="project-index">0{index + 1}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <div className="project-contribution">
                <h3>Contribution</h3>
                <p>{project.contribution}</p>
              </div>
              <ul className="tag-list" aria-label="Technology and practice tags">
                {project.technologyTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="sample-placeholder">
                <span className="sample-icon" aria-hidden="true">
                  +
                </span>
                <p>{project.note}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">
          No projects match both filters. Try a different area or technology.
        </p>
      )}
    </section>
  );
}
