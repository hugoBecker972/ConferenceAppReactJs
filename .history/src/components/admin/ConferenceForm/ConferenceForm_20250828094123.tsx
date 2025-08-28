import React, { useState, useEffect } from 'react';
import { Conference, ConferenceFormData, Speaker, Stakeholder } from '../../../types';
import { Button, Input } from '../../common';
import './ConferenceForm.css';

interface ConferenceFormProps {
  conference?: Conference | null;
  onSubmit: (data: ConferenceFormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export const ConferenceForm: React.FC<ConferenceFormProps> = ({
  conference,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [formData, setFormData] = useState<ConferenceFormData>({
    title: '',
    date: '',
    description: '',
    img: '',
    content: '',
    duration: '',
    addressl1: '',
    addressl2: '',
    postalCode: '',
    city: '',
    coordinates: [],
    speakers: [{ firstname: '', lastname: '' }],
    stakeholders: [],
    mainColor: '#2563eb',
    secondColor: '#3b82f6',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Charger les données de la conférence en mode édition
  useEffect(() => {
    if (conference) {
      setFormData({
        title: conference.title || '',
        date: conference.date || '',
        description: conference.description || '',
        img: conference.img || '',
        content: conference.content || '',
        duration: conference.duration || '',
        addressl1: conference.osMap?.addressl1 || '',
        addressl2: conference.osMap?.addressl2 || '',
        postalCode: conference.osMap?.postalCode || '',
        city: conference.osMap?.city || '',
        coordinates: conference.osMap?.coordinates || [],
        speakers: conference.speakers.length > 0 ? conference.speakers : [{ firstname: '', lastname: '' }],
        stakeholders: conference.stakeholders || [],
        mainColor: conference.design.mainColor || '#2563eb',
        secondColor: conference.design.secondColor || '#3b82f6',
      });
    }
  }, [conference]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Le titre est requis';
    }

    if (!formData.date.trim()) {
      newErrors.date = 'La date est requise';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La description est requise';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Le contenu est requis';
    }

    if (!formData.mainColor.trim()) {
      newErrors.mainColor = 'La couleur principale est requise';
    }

    if (!formData.secondColor.trim()) {
      newErrors.secondColor = 'La couleur secondaire est requise';
    }

    // Vérifier les speakers
    const validSpeakers = formData.speakers.filter(s => s.firstname.trim() && s.lastname.trim());
    if (validSpeakers.length === 0) {
      newErrors.speakers = 'Au moins un intervenant est requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Nettoyer les données avant soumission
    const cleanedData: ConferenceFormData = {
      ...formData,
      speakers: formData.speakers.filter(s => s.firstname.trim() && s.lastname.trim()),
      stakeholders: formData.stakeholders.filter(s => s.firstname.trim() && s.lastname.trim()),
    };

    await onSubmit(cleanedData);
  };

  const handleInputChange = (field: keyof ConferenceFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Effacer l'erreur si elle existe
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const addSpeaker = () => {
    setFormData(prev => ({
      ...prev,
      speakers: [...prev.speakers, { firstname: '', lastname: '' }],
    }));
  };

  const removeSpeaker = (index: number) => {
    setFormData(prev => ({
      ...prev,
      speakers: prev.speakers.filter((_, i) => i !== index),
    }));
  };

  const updateSpeaker = (index: number, field: keyof Speaker, value: string) => {
    setFormData(prev => ({
      ...prev,
      speakers: prev.speakers.map((speaker, i) => 
        i === index ? { ...speaker, [field]: value } : speaker
      ),
    }));
  };

  const addStakeholder = () => {
    setFormData(prev => ({
      ...prev,
      stakeholders: [...prev.stakeholders, { firstname: '', lastname: '', job: '', img: '' }],
    }));
  };

  const removeStakeholder = (index: number) => {
    setFormData(prev => ({
      ...prev,
      stakeholders: prev.stakeholders.filter((_, i) => i !== index),
    }));
  };

  const updateStakeholder = (index: number, field: keyof Stakeholder, value: string) => {
    setFormData(prev => ({
      ...prev,
      stakeholders: prev.stakeholders.map((stakeholder, i) => 
        i === index ? { ...stakeholder, [field]: value } : stakeholder
      ),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="conference-form">
      <div className="conference-form__grid">
        {/* Informations principales */}
        <div className="conference-form__section">
          <h3 className="conference-form__section-title">Informations principales</h3>
          
          <Input
            label="Titre *"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            error={errors.title}
            fullWidth
          />

          <Input
            label="Date et heure *"
            type="datetime-local"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            error={errors.date}
            fullWidth
          />

          <Input
            label="Durée"
            placeholder="Ex: 2h30, 1 jour, etc."
            value={formData.duration}
            onChange={(e) => handleInputChange('duration', e.target.value)}
            fullWidth
          />

          <Input
            label="Image (URL)"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={formData.img}
            onChange={(e) => handleInputChange('img', e.target.value)}
            fullWidth
          />

          <div className="conference-form__field">
            <label className="conference-form__label">Description *</label>
            <textarea
              className="conference-form__textarea"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Description courte de la conférence"
              rows={3}
            />
            {errors.description && (
              <span className="conference-form__error">{errors.description}</span>
            )}
          </div>

          <div className="conference-form__field">
            <label className="conference-form__label">Contenu détaillé *</label>
            <textarea
              className="conference-form__textarea"
              value={formData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="Contenu détaillé de la conférence (HTML autorisé)"
              rows={6}
            />
            {errors.content && (
              <span className="conference-form__error">{errors.content}</span>
            )}
          </div>
        </div>

        {/* Design */}
        <div className="conference-form__section">
          <h3 className="conference-form__section-title">Design</h3>
          
          <div className="conference-form__colors">
            <Input
              label="Couleur principale *"
              type="color"
              value={formData.mainColor}
              onChange={(e) => handleInputChange('mainColor', e.target.value)}
              error={errors.mainColor}
            />

            <Input
              label="Couleur secondaire *"
              type="color"
              value={formData.secondColor}
              onChange={(e) => handleInputChange('secondColor', e.target.value)}
              error={errors.secondColor}
            />
          </div>
        </div>

        {/* Localisation */}
        <div className="conference-form__section">
          <h3 className="conference-form__section-title">Localisation</h3>
          
          <Input
            label="Adresse ligne 1"
            value={formData.addressl1}
            onChange={(e) => handleInputChange('addressl1', e.target.value)}
            fullWidth
          />

          <Input
            label="Adresse ligne 2"
            value={formData.addressl2}
            onChange={(e) => handleInputChange('addressl2', e.target.value)}
            fullWidth
          />

          <div className="conference-form__address-row">
            <Input
              label="Code postal"
              value={formData.postalCode}
              onChange={(e) => handleInputChange('postalCode', e.target.value)}
            />

            <Input
              label="Ville"
              value={formData.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
            />
          </div>
        </div>

        {/* Intervenants */}
        <div className="conference-form__section">
          <div className="conference-form__section-header">
            <h3 className="conference-form__section-title">Intervenants *</h3>
            <Button type="button" variant="ghost" size="sm" onClick={addSpeaker}>
              Ajouter
            </Button>
          </div>

          {errors.speakers && (
            <span className="conference-form__error">{errors.speakers}</span>
          )}

          <div className="conference-form__speakers">
            {formData.speakers.map((speaker, index) => (
              <div key={index} className="conference-form__speaker">
                <Input
                  placeholder="Prénom"
                  value={speaker.firstname}
                  onChange={(e) => updateSpeaker(index, 'firstname', e.target.value)}
                />
                
                <Input
                  placeholder="Nom"
                  value={speaker.lastname}
                  onChange={(e) => updateSpeaker(index, 'lastname', e.target.value)}
                />

                {formData.speakers.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSpeaker(index)}
                  >
                    ✕
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Parties prenantes */}
        <div className="conference-form__section">
          <div className="conference-form__section-header">
            <h3 className="conference-form__section-title">Parties prenantes</h3>
            <Button type="button" variant="ghost" size="sm" onClick={addStakeholder}>
              Ajouter
            </Button>
          </div>

          <div className="conference-form__stakeholders">
            {formData.stakeholders.map((stakeholder, index) => (
              <div key={index} className="conference-form__stakeholder">
                <Input
                  placeholder="Prénom"
                  value={stakeholder.firstname}
                  onChange={(e) => updateStakeholder(index, 'firstname', e.target.value)}
                />
                
                <Input
                  placeholder="Nom"
                  value={stakeholder.lastname}
                  onChange={(e) => updateStakeholder(index, 'lastname', e.target.value)}
                />

                <Input
                  placeholder="Poste/Fonction"
                  value={stakeholder.job || ''}
                  onChange={(e) => updateStakeholder(index, 'job', e.target.value)}
                />

                <Input
                  placeholder="Image (URL)"
                  value={stakeholder.img || ''}
                  onChange={(e) => updateStakeholder(index, 'img', e.target.value)}
                />

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeStakeholder(index)}
                >
                  ✕
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="conference-form__actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" variant="primary" loading={loading}>
          {conference ? 'Modifier' : 'Créer'}
        </Button>
      </div>
    </form>
  );
};
