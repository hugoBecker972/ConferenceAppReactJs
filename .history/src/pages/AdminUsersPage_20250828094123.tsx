import React, { useState, useEffect } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { Button, Card, CardBody, Loading } from '../components/common';
import { User } from '../types';
import { userService } from '../services/userService';
import './AdminUsersPage.css';

export const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const { showSuccess, showError } = useNotification();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAll();
      setUsers(data);
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error);
      showError('Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handlePromoteUser = async (userId: string) => {
    try {
      setActionLoading(userId);
      await userService.promoteToAdmin(userId);
      showSuccess('Utilisateur promu administrateur avec succès');
      fetchUsers(); // Recharger la liste
    } catch (error) {
      console.error('Erreur lors de la promotion:', error);
      showError('Erreur lors de la promotion de l\'utilisateur');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDemoteUser = async (userId: string) => {
    try {
      setActionLoading(userId);
      await userService.demoteToUser(userId);
      showSuccess('Administrateur rétrogradé utilisateur avec succès');
      fetchUsers(); // Recharger la liste
    } catch (error) {
      console.error('Erreur lors de la rétrogradation:', error);
      showError('Erreur lors de la rétrogradation de l\'utilisateur');
    } finally {
      setActionLoading(null);
    }
  };

  const getUserTypeLabel = (type: string) => {
    return type === 'admin' ? 'Administrateur' : 'Utilisateur';
  };

  const getUserTypeBadgeClass = (type: string) => {
    return type === 'admin' 
      ? 'admin-users__badge admin-users__badge--admin'
      : 'admin-users__badge admin-users__badge--user';
  };

  if (loading) {
    return (
      <div className="admin-users__loading">
        <Loading size="lg" text="Chargement des utilisateurs..." />
      </div>
    );
  }

  return (
    <div className="admin-users">
      <div className="admin-users__header">
        <div className="admin-users__title-section">
          <h1 className="admin-users__title">
            Administration des utilisateurs
          </h1>
          <p className="admin-users__subtitle">
            Gérez les rôles et permissions des utilisateurs
          </p>
        </div>
        
        <div className="admin-users__stats">
          <div className="admin-users__stat">
            <span className="admin-users__stat-number">{users.length}</span>
            <span className="admin-users__stat-label">Utilisateurs</span>
          </div>
          <div className="admin-users__stat">
            <span className="admin-users__stat-number">
              {users.filter(u => u.type === 'admin').length}
            </span>
            <span className="admin-users__stat-label">Administrateurs</span>
          </div>
        </div>
      </div>

      <div className="admin-users__content">
        {users.length === 0 ? (
          <Card padding="lg">
            <CardBody>
              <div className="admin-users__empty">
                <div className="admin-users__empty-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="admin-users__empty-title">Aucun utilisateur</h3>
                <p className="admin-users__empty-description">
                  Aucun utilisateur n'est enregistré dans le système.
                </p>
              </div>
            </CardBody>
          </Card>
        ) : (
          <div className="admin-users__grid">
            {users.map((user) => (
              <Card key={user.id} className="admin-users__card" padding="md" shadow="sm">
                <CardBody>
                  <div className="admin-users__user">
                    <div className="admin-users__user-header">
                      <div className="admin-users__user-avatar">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                      </div>
                      
                      <div className="admin-users__user-info">
                        <h3 className="admin-users__user-id">{user.id}</h3>
                        <span className={getUserTypeBadgeClass(user.type)}>
                          {getUserTypeLabel(user.type)}
                        </span>
                      </div>
                    </div>

                    <div className="admin-users__user-actions">
                      {user.type === 'user' ? (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handlePromoteUser(user.id)}
                          loading={actionLoading === user.id}
                          icon={
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M7 17l9.2-9.2M17 17V7H7"></path>
                            </svg>
                          }
                        >
                          Promouvoir admin
                        </Button>
                      ) : (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleDemoteUser(user.id)}
                          loading={actionLoading === user.id}
                          icon={
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M17 7l-9.2 9.2M7 7v10h10"></path>
                            </svg>
                          }
                        >
                          Rétrograder utilisateur
                        </Button>
                      )}
                    </div>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
