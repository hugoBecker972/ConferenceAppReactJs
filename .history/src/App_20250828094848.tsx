import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/auth';
import { ToastContainer } from './components/common';
import { HomePage } from './pages/HomePage';
import { ConferenceDetailPage } from './pages/ConferenceDetailPage';
import { LoginPage } from './pages/LoginPage';
import { AdminConferencesPage } from './pages/AdminConferencesPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <>
      <Layout>
        <Routes>
          {/* Routes publiques */}
          <Route path="/" element={<HomePage />} />
          <Route path="/conference/:id" element={<ConferenceDetailPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Routes protégées - Admin uniquement */}
          <Route
            path="/admin/conferences"
            element={
              <ProtectedRoute requireAdmin>
                <AdminConferencesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute requireAdmin>
                <AdminUsersPage />
              </ProtectedRoute>
            }
          />

          {/* Route 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>

      {/* Conteneur de notifications */}
      <ToastContainer />
    </>
  );
};

export default App;
