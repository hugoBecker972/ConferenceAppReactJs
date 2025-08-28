import React, { ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../common';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="layout">
      <header className="layout__header">
        <nav className="layout__nav container">
          <div className="layout__nav-brand">
            <Link to="/" className="layout__brand-link">
              <h1 className="layout__brand-title">ConferenceApp</h1>
            </Link>
          </div>

          <div className="layout__nav-links">
            <Link 
              to="/" 
              className={`layout__nav-link ${isActive('/') ? 'layout__nav-link--active' : ''}`}
            >
              Accueil
            </Link>

            {isAuthenticated && isAdmin && (
              <>
                <Link 
                  to="/admin/conferences" 
                  className={`layout__nav-link ${isActive('/admin/conferences') ? 'layout__nav-link--active' : ''}`}
                >
                  Admin Conférences
                </Link>
                <Link 
                  to="/admin/users" 
                  className={`layout__nav-link ${isActive('/admin/users') ? 'layout__nav-link--active' : ''}`}
                >
                  Admin Utilisateurs
                </Link>
              </>
            )}
          </div>

          <div className="layout__nav-actions">
            {isAuthenticated ? (
              <div className="layout__user-menu">
                <span className="layout__user-info">
                  Bonjour, {user?.id}
                  {isAdmin && <span className="layout__admin-badge">Admin</span>}
                </span>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Button 
                variant="primary" 
                size="sm" 
                onClick={() => navigate('/login')}
              >
                Connexion
              </Button>
            )}
          </div>

          {/* Menu mobile */}
          <button 
            className="layout__mobile-menu-button"
            aria-label="Menu de navigation"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 12h18M3 6h18M3 18h18" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </nav>
      </header>

      <main className="layout__main">
        <div className="container">
          {children}
        </div>
      </main>

      <footer className="layout__footer">
        <div className="container">
          <p className="layout__footer-text">
            © 2025 ConferenceApp. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
};
