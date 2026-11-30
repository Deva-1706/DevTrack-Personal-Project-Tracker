import { Project, ProjectStatus } from '../types/project';

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
  onMoveStatus: (id: string, newStatus: ProjectStatus) => void;
}

const STATUS_LABELS: Record<ProjectStatus, string> = {
  active: 'Active',
  completed: 'Completed',
  upcoming: 'Upcoming',
};

const ALL_STATUSES: ProjectStatus[] = ['active', 'completed', 'upcoming'];

function ProjectCard({
  project,
  onEdit,
  onDelete,
  onMoveStatus,
}: ProjectCardProps) {
  const moveTargets = ALL_STATUSES.filter((s) => s !== project.status);

  return (
    <article className="card project-card">
      <div className="card-header">
        <div>
          <h3 className="card-title">{project.name}</h3>
          <span className={`status-pill status-${project.status}`}>
            {STATUS_LABELS[project.status]}
          </span>
        </div>
        <span className="card-date">{project.createdAt}</span>
      </div>

      <p className="card-description">{project.description}</p>

      {project.technologies.length > 0 && (
        <div className="tag-list">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
      )}

      {(project.githubUrl || project.liveUrl) && (
        <div className="card-links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-btn"
            >
              GitHub Repo
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="link-btn"
            >
              Live Project
            </a>
          )}
        </div>
      )}

      {project.documents.length > 0 && (
        <div className="card-docs">
          <h4>Documents</h4>
          <ul>
            {project.documents.map((doc) => (
              <li key={doc.id}>
                {doc.url ? (
                  <a href={doc.url} target="_blank" rel="noreferrer">
                    {doc.name || doc.url}
                  </a>
                ) : (
                  <span>{doc.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card-actions">
        <div className="move-actions">
          {moveTargets.map((target) => (
            <button
              key={target}
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onMoveStatus(project.id, target)}
            >
              Move to {STATUS_LABELS[target]}
            </button>
          ))}
        </div>

        <div className="crud-actions">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onEdit(project)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(project.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
