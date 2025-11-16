import React, { useState } from 'react';
import './SecretsList.css';
import { SecretListItem } from '../types';
import { api } from '../services/api';
import SecretDetail from './SecretDetail';

interface SecretsListProps {
  secrets: SecretListItem[];
  loading: boolean;
  selectedSecrets: Set<string>;
  onToggleSelect: (name: string) => void;
  onUpdate: () => void;
  onDelete: () => void;
}

const SecretsList: React.FC<SecretsListProps> = ({
  secrets,
  loading,
  selectedSecrets,
  onToggleSelect,
  onUpdate,
  onDelete,
}) => {
  const [expandedSecret, setExpandedSecret] = useState<string | null>(null);
  const [detailSecret, setDetailSecret] = useState<any>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const handleExpand = async (name: string) => {
    if (expandedSecret === name) {
      setExpandedSecret(null);
      setDetailSecret(null);
    } else {
      setExpandedSecret(name);
      setLoadingDetail(true);
      try {
        const secret = await api.getSecret(name);
        setDetailSecret(secret);
      } catch (error) {
        console.error('Failed to load secret detail:', error);
      } finally {
        setLoadingDetail(false);
      }
    }
  };

  const handleDelete = async (name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await api.deleteSecret(name);
        onDelete();
      } catch (error: any) {
        alert(`Failed to delete secret: ${error.message}`);
      }
    }
  };

  if (loading && secrets.length === 0) {
    return (
      <div className="secrets-list loading">
        <div className="spinner">Loading secrets...</div>
      </div>
    );
  }

  if (secrets.length === 0) {
    return (
      <div className="secrets-list empty">
        <p>No secrets found. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="secrets-list">
      {secrets.map((secret) => (
        <div key={secret.arn} className="secret-item">
          <div className="secret-item-header">
            <input
              type="checkbox"
              checked={selectedSecrets.has(secret.name)}
              onChange={() => onToggleSelect(secret.name)}
              className="secret-checkbox"
            />
            <div className="secret-info" onClick={() => handleExpand(secret.name)}>
              <h3 className="secret-name">{secret.name}</h3>
              {secret.description && (
                <p className="secret-description">{secret.description}</p>
              )}
              {secret.tags && secret.tags.length > 0 && (
                <div className="secret-tags">
                  {secret.tags.map((tag, idx) => (
                    <span key={idx} className="tag">
                      {tag.Key}: {tag.Value}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="secret-actions">
              <button
                className="btn btn-sm"
                onClick={() => handleExpand(secret.name)}
              >
                {expandedSecret === secret.name ? 'Collapse' : 'View'}
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(secret.name)}
              >
                Delete
              </button>
            </div>
          </div>

          {expandedSecret === secret.name && (
            <div className="secret-detail">
              {loadingDetail ? (
                <div className="loading">Loading details...</div>
              ) : (
                detailSecret && (
                  <SecretDetail
                    secret={detailSecret}
                    onUpdate={onUpdate}
                  />
                )
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SecretsList;


