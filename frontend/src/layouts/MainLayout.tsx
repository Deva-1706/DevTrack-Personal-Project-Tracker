import { ReactNode, useState } from 'react';
import { PageKey } from '../types/project';

interface NavItem {
  key: PageKey;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'active', label: 'Active Projects' },
  { key: 'completed', label: 'Completed Projects' },
  { key: 'upcoming', label: 'Upcoming Projects' },
  { key: 'ideas', label: 'Idea Vault' },
];

interface MainLayoutProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
  counts: Record<PageKey, number | null>;
  children: ReactNode;
}

function MainLayout({
  currentPage,
  onNavigate,
  counts,
  children,
}: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSelectPage = (page: PageKey) => {
    onNavigate(page);
    setSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      <header className="mobile-header">
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setSidebarOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
        <span className="mobile-brand">DevTrack</span>
      </header>

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <h2>DevTrack</h2>
          <p>Personal Project Tracker</p>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const count = counts[item.key];
            return (
              <button
                key={item.key}
                type="button"
                className={`nav-link ${currentPage === item.key ? 'active' : ''}`}
                onClick={() => handleSelectPage(item.key)}
              >
                <span>{item.label}</span>
                {count !== null && <span className="nav-badge">{count}</span>}
              </button>
            );
          })}
        </nav>
      </aside>

      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className="main-content">{children}</main>
    </div>
  );
}

export default MainLayout;
