import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { Button, Input, Card, CardBody } from '../components/common';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  const [formData, setFormData] = useState({
    id: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { login, isAuthenticated } = useAuth();
  const { showError, showSuccess } = useNotification();
  const location = useLocation();

  // Rediriger si déjà connecté
  if (isAuthenticated) {
    const from = (location.state as any)?.from?.pathname || '/';
    return <Navigate to={from} replace />;
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.id.trim()) {
      newErrors.id = 'L\'identifiant est requis';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (formData.password.length < 3) {
      newErrors.password = 'Le mot de passe doit contenir au moins 3 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const success = await login(formData.id, formData.password);
      
      if (success) {
        showSuccess('Connexion réussie !');
        // La redirection sera gérée par le Navigate ci-dessus lors du re-render
      } else {
        showError('Identifiants incorrects');
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      showError('Une erreur est survenue lors de la connexion');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  return (
    <div className="login-page">
      <div className="login-page__container">
        <Card className="login-page__card" padding="lg" shadow="lg">
          <CardBody>
            <div className="login-page__header">
              <h1 className="login-page__title">Connexion</h1>
              <p className="login-page__subtitle">
                Connectez-vous pour accéder à votre compte
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-page__form" noValidate>
              <div className="login-page__field">
                <Input
                  id="id"
                  name="id"
                  type="text"
                  label="Identifiant"
                  value={formData.id}
                  onChange={handleChange}
                  error={errors.id}
                  required
                  autoComplete="username"
                  leftIcon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  }
                  fullWidth
                />
              </div>

              <div className="login-page__field">
                <Input
                  id="password"
                  name="password"
                  type="password"
                  label="Mot de passe"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  required
                  autoComplete="current-password"
                  leftIcon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <circle cx="12" cy="16" r="1"></circle>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  }
                  fullWidth
                />
              </div>

              <div className="login-page__actions">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={loading}
                  fullWidth
                >
                  Se connecter
                </Button>
              </div>
            </form>

            <div className="login-page__demo">
              <p className="login-page__demo-title">Comptes de démonstration :</p>
              <div className="login-page__demo-accounts">
                <div className="login-page__demo-account">
                  <strong>Admin :</strong> admin / admin
                </div>
                <div className="login-page__demo-account">
                  <strong>Utilisateur :</strong> user / user
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
