function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <span className="project-number">{project.id}</span>

      <img
        src={project.image}
        alt={project.title}
        className="project-image"
      />
      
      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <span className="project-tech">
        {project.technologies}
      </span>
      {project.link && (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-card-btn btn-outline">
          View project
        </a>
      )}
    </article>
  );
}

export default ProjectCard;