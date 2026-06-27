import { useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useThemeStore } from '../features/theme/stores/themeStore';
import { ThemeToggle } from './ThemeToggle';

export function Layout() {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-content">
          <Link to="/" className="logo" aria-label="Home">Trip Planner</Link>
          <nav aria-label="Main navigation">
            <Link to="/" className="nav-link">Dashboard</Link>
            <Link to="/add" className="nav-link">Add Trip</Link>
          </nav>
          <ThemeToggle />
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
