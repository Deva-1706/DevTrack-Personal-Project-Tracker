import { useState } from 'react';
import {
  Project,
  ProjectFormData,
  ProjectStatus,
} from '../types/project';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';

interface ProjectSectionProps {
  title: string;
  subtitle: string;
  status: ProjectStatus;
  projects: Project[];
  onAddProject: (data: ProjectFormData) => void;
  onUpdateProject: (id: string, data: ProjectFormData) => void;
  onDeleteProject: (id: string) => void;
  onMoveStatus: (id: string, newStatus: ProjectStatus) => void;
}

function ProjectSection({
  title,
  subtitle,
  status,
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onMoveStatus,
}: ProjectSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleOpenAdd = () => {
    setEditingProject(null);
    setShowForm(true);
  };

  const handleOpenEdit = (project: Project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleSubmit = (data: ProjectFormData) => {
    if (editingProject) {
      onUpdateProject(editingProject.id, data);
    } else {
      onAddProject(data);
    }
    setShowForm(false);
    setEditingProject(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>{title}</h1>
          <p className="page-subtitle">{subtitle}</p>
        </div>
        {!showForm && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleOpenAdd}
          >
            + Add Project
          </button>
        )}
      </div>

      {showForm && (
        <ProjectForm
          defaultStatus={status}
          initialProject={editingProject}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}

      {projects.length === 0 ? (
        <div className="card empty-state">
          <p>No projects in {title.toLowerCase()} yet.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleOpenEdit}
              onDelete={onDeleteProject}
              onMoveStatus={onMoveStatus}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectSection;
