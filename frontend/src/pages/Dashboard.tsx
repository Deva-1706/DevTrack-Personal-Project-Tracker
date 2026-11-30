import { Idea, PageKey, Project } from '../types/project';

interface DashboardProps {
  projects: Project[];
  ideas: Idea[];
  onNavigate: (page: PageKey) => void;
}

function Dashboard({ projects, ideas, onNavigate }: DashboardProps) {
  const activeCount = projects.filter((p) => p.status === 'active').length;
  const completedCount = projects.filter(
    (p) => p.status === 'completed'
  ).length;
  const upcomingCount = projects.filter((p) => p.status === 'upcoming').length;
  const recentProjects = projects.slice(0, 4);

  const stats: {
    label: string;
    count: number;
    page: PageKey;
    accent: string;
  }[] = [
    {
      label: 'Active Projects',
      count: activeCount,
      page: 'active',
      accent: 'stat-active',
    },
    {
      label: 'Completed Projects',
      count: completedCount,
      page: 'completed',
      accent: 'stat-completed',
    },
    {
      label: 'Upcoming Projects',
      count: upcomingCount,
      page: 'upcoming',
      accent: 'stat-upcoming',
    },
    {
      label: 'Idea Vault',
      count: ideas.length,
      page: 'ideas',
      accent: 'stat-ideas',
    },
  ];

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Overview of your projects, ideas, and documentation.
          </p>
        </div>
        <div className="total-pill">Total Projects: {projects.length}</div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            className={`card stat-card ${stat.accent}`}
            onClick={() => onNavigate(stat.page)}
          >
            <span className="stat-label">{stat.label}</span>
            <strong className="stat-value">{stat.count}</strong>
          </button>
        ))}
      </div>

      <div className="card recent-section">
        <div className="recent-header">
          <h2>Recent Projects</h2>
        </div>

        {recentProjects.length === 0 ? (
          <p className="empty-text">No projects added yet.</p>
        ) : (
          <ul className="recent-list">
            {recentProjects.map((project) => (
              <li key={project.id} className="recent-item">
                <div>
                  <strong>{project.name}</strong>
                  <p>{project.description}</p>
                </div>
                <span className={`status-pill status-${project.status}`}>
                  {project.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Dashboard;
