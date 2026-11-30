import ProjectSection from '../components/ProjectSection';
import {
  Project,
  ProjectFormData,
  ProjectStatus,
} from '../types/project';

interface ProjectsPageProps {
  projects: Project[];
  onAddProject: (data: ProjectFormData) => void;
  onUpdateProject: (id: string, data: ProjectFormData) => void;
  onDeleteProject: (id: string) => void;
  onMoveStatus: (id: string, newStatus: ProjectStatus) => void;
}

function CompletedProjects({
  projects,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onMoveStatus,
}: ProjectsPageProps) {
  return (
    <ProjectSection
      title="Completed Projects"
      subtitle="Finished projects archived for reference."
      status="completed"
      projects={projects}
      onAddProject={onAddProject}
      onUpdateProject={onUpdateProject}
      onDeleteProject={onDeleteProject}
      onMoveStatus={onMoveStatus}
    />
  );
}

export default CompletedProjects;
