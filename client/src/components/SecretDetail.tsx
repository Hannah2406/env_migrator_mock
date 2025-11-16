import React, { useState } from 'react';
import './SecretDetail.css';
import { Secret } from '../types';
import { api } from '../services/api';

interface SecretDetailProps {
  secret: Secret;
  onUpdate: () => void;
}

const SecretDetail: React.FC<SecretDetailProps> = ({ secret, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    value: secret.value || '',
    description: secret.description || '',
    tags: secret.tags || {},
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setLoading(true);
    setError(null);
    try {
      await api.updateSecret(secret.name, formData);
      setIsEditing(false);
      onUpdate();
    } catch (err: any) {
      setError(err.message || 'Failed to update secret');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      value: secret.value || '',
      description: secret.description || '',
      tags: secret.tags || {},
    });
    setIsEditing(false);
    setError(null);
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

  return (
    <div className="secret-detail">
      <div className="detail-header">
        <h4>Secret Details</h4>
        {!isEditing && (
          <button className="btn btn-sm" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="detail-field">
        <label>Name</label>
        <input type="text" value={secret.name} disabled />
      </div>

      <div className="detail-field">
        <label>Description</label>
        {isEditing ? (
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
          />
        ) : (
          <div className="field-value">{secret.description || 'No description'}</div>
        )}
      </div>

      <div className="detail-field">
        <label>Value</label>
        {isEditing ? (
          <textarea
            value={formData.value}
            onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
            rows={5}
            className="secret-value-input"
          />
        ) : (
          <div className="field-value secret-value">
            {secret.value ? '••••••••' : 'No value'}
          </div>
        )}
      </div>

      <div className="detail-field">
        <label>Tags</label>
        {isEditing ? (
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
                  className="btn btn-sm btn-danger"
                  onClick={() => handleRemoveTag(key)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              className="btn btn-sm"
              onClick={() => handleTagChange(`tag-${Date.now()}`, '')}
            >
              Add Tag
            </button>
          </div>
        ) : (
          <div className="field-value">
            {secret.tags && Object.keys(secret.tags).length > 0 ? (
              <div className="tags-display">
                {Object.entries(secret.tags).map(([key, value]) => (
                  <span key={key} className="tag">
                    {key}: {value}
                  </span>
                ))}
              </div>
            ) : (
              'No tags'
            )}
          </div>
        )}
      </div>

      {secret.arn && (
        <div className="detail-field">
          <label>ARN</label>
          <div className="field-value arn">{secret.arn}</div>
        </div>
      )}

      {isEditing && (
        <div className="detail-actions">
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button
            className="btn btn-sm"
            onClick={handleCancel}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default SecretDetail;


