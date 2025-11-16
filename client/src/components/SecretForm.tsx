import React, { useState } from 'react';
import './SecretForm.css';
import { api } from '../services/api';

interface SecretFormProps {
  onSuccess: () => void;
}

const SecretForm: React.FC<SecretFormProps> = ({ onSuccess }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    value: '',
    description: '',
    tags: {} as Record<string, string>,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await api.createSecret(formData);
      setFormData({
        name: '',
        value: '',
        description: '',
        tags: {},
      });
      setIsOpen(false);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to create secret');
    } finally {
      setLoading(false);
    }
  };

  const handleTagChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      tags: {
        ...prev.tags,
        [key]: value,
      },
    }));
  };

  const handleRemoveTag = (key: string) => {
    setFormData(prev => {
      const newTags = { ...prev.tags };
      delete newTags[key];
      return {
        ...prev,
        tags: newTags,
      };
    });
  };

  if (!isOpen) {
    return (
      <div className="secret-form-toggle">
        <button className="btn btn-primary" onClick={() => setIsOpen(true)}>
          + Create New Secret
        </button>
      </div>
    );
  }

  return (
    <div className="secret-form-container">
      <form className="secret-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h3>Create New Secret</h3>
          <button
            type="button"
            className="btn-close"
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-field">
          <label>Name *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            required
            placeholder="secret-name"
          />
        </div>

        <div className="form-field">
          <label>Value</label>
          <textarea
            value={formData.value}
            onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
            rows={4}
            placeholder="Secret value"
          />
        </div>

        <div className="form-field">
          <label>Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            rows={2}
            placeholder="Optional description"
          />
        </div>

        <div className="form-field">
          <label>Tags</label>
          <div className="tags-editor">
            {Object.entries(formData.tags).map(([key, value]) => (
              <div key={key} className="tag-input-row">
                <input
                  type="text"
                  value={key}
                  onChange={(e) => {
                    const newTags = { ...formData.tags };
                    delete newTags[key];
                    newTags[e.target.value] = value;
                    setFormData(prev => ({ ...prev, tags: newTags }));
                  }}
                  placeholder="Tag key"
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) => handleTagChange(key, e.target.value)}
                  placeholder="Tag value"
                />
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => handleRemoveTag(key)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => handleTagChange(`tag-${Date.now()}`, '')}
            >
              Add Tag
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Secret'}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setIsOpen(false)}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default SecretForm;


