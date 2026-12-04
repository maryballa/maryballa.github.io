import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Academic", "Personal"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="section projects" id="projects">
      <p className="eyebrow">WORK</p>

      <h2>Projects</h2>

      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={
              activeFilter === filter ? "active" : ""
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;