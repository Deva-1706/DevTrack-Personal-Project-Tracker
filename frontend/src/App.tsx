import { useEffect, useState } from 'react';
import MainLayout from './layouts/MainLayout';
import ActiveProjects from './pages/ActiveProjects';
import CompletedProjects from './pages/CompletedProjects';
import Dashboard from './pages/Dashboard';
import IdeaVault from './pages/IdeaVault';
import UpcomingProjects from './pages/UpcomingProjects';
import {
  createIdea,
  createProject,
  deleteIdea,
  deleteProject,
  fetchIdeas,
  fetchProjects,
  updateProject,
  updateProjectStatus,
} from './services/api';
import {
  Idea,
  PageKey,
  Project,
  ProjectFormData,
  ProjectStatus,
} from './types/project';

function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>('dashboard');
  const [projects, setProjects] = useState<Project[]>([]);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadInitialData() {
      setLoading(true);
      setError(null);
      try {
        const [projectsData, ideasData] = await Promise.all([
          fetchProjects(),
          fetchIdeas(),
        ]);
        if (!cancelled) {
          setProjects(projectsData);
          setIdeas(ideasData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load data from server.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadInitialData();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleAddProject = async (data: ProjectFormData) => {
    setError(null);
    try {
      const created = await createProject(data);
      setProjects((prev) => [created, ...prev]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to create project.'
      );
    }
  };

  const handleUpdateProject = async (id: string, data: ProjectFormData) => {
    setError(null);
    try {
      const updated = await updateProject(id, data);
      setProjects((prev) =>
        prev.map((project) => (project.id === id ? updated : project))
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to update project.'
      );
    }
  };

  const handleDeleteProject = async (id: string) => {
    setError(null);
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((project) => project.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to delete project.'
      );
    }
  };

  const handleMoveStatus = async (id: string, newStatus: ProjectStatus) => {
    setError(null);
    try {
      const updated = await updateProjectStatus(id, newStatus);
      setProjects((prev) =>
        prev.map((project) => (project.id === id ? updated : project))
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to update project status.'
      );
    }
  };

  const handleAddIdea = async (
    title: string,
    description: string,
    tags: string[]
  ) => {
    setError(null);
    try {
      const created = await createIdea(title, description, tags);
      setIdeas((prev) => [created, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add idea.');
    }
  };

  const handleDeleteIdea = async (id: string) => {
    setError(null);
    try {
      await deleteIdea(id);
      setIdeas((prev) => prev.filter((idea) => idea.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete idea.');
    }
  };

  const activeProjects = projects.filter((p) => p.status === 'active');
  const completedProjects = projects.filter((p) => p.status === 'completed');
  const upcomingProjects = projects.filter((p) => p.status === 'upcoming');

  const navCounts: Record<PageKey, number | null> = {
    dashboard: null,
    active: activeProjects.length,
    completed: completedProjects.length,
    upcoming: upcomingProjects.length,
    ideas: ideas.length,
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            projects={projects}
            ideas={ideas}
            onNavigate={setCurrentPage}
          />
        );
      case 'active':
        return (
          <ActiveProjects
            projects={activeProjects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onMoveStatus={handleMoveStatus}
          />
        );
      case 'completed':
        return (
          <CompletedProjects
            projects={completedProjects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onMoveStatus={handleMoveStatus}
          />
        );
      case 'upcoming':
        return (
          <UpcomingProjects
            projects={upcomingProjects}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onMoveStatus={handleMoveStatus}
          />
        );
      case 'ideas':
        return (
          <IdeaVault
            ideas={ideas}
            onAddIdea={handleAddIdea}
            onDeleteIdea={handleDeleteIdea}
          />
        );
    }
  };

  return (
    <MainLayout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      counts={navCounts}
    >
      {error && (
        <div className="status-banner error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setError(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <div className="card status-banner loading-banner">
          Loading projects and ideas...
        </div>
      ) : (
        renderPage()
      )}
    </MainLayout>
  );
}

export default App;
