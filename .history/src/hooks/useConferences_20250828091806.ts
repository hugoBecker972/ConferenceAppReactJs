import { useState, useEffect } from 'react';
import { Conference } from '../types';
import { conferenceService } from '../services/conferenceService';
import { useNotification } from '../contexts/NotificationContext';

export const useConferences = () => {
  const [conferences, setConferences] = useState<Conference[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { showError } = useNotification();

  const fetchConferences = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await conferenceService.getAllConferences();
      setConferences(data);
    } catch (err) {
      const errorMessage = 'Erreur lors du chargement des conférences';
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConferences();
  }, []);

  return {
    conferences,
    loading,
    error,
    refetch: fetchConferences,
  };
};

export const useConference = (id: string) => {
  const [conference, setConference] = useState<Conference | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { showError } = useNotification();

  useEffect(() => {
    const fetchConference = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);
        const data = await conferenceService.getById(id);
        setConference(data);
      } catch (err) {
        const errorMessage = 'Erreur lors du chargement de la conférence';
        setError(errorMessage);
        showError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchConference();
  }, [id, showError]);

  return {
    conference,
    loading,
    error,
  };
};
