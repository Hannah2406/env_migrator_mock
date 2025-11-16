import React, { useState } from 'react';
import './BatchOperations.css';
import { api } from '../services/api';
import { Secret } from '../types';

interface BatchOperationsProps {
  selectedSecrets: string[];
  onSuccess: () => void;
}

const BatchOperations: React.FC<BatchOperationsProps> = ({ selectedSecrets, onSuccess }) => {
  const [operation, setOperation] = useState<'edit' | 'delete' | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [secrets, setSecrets] = useState<Secret[]>([]);
  const [forceDelete, setForceDelete] = useState(false);

  const handleLoadSecrets = async () => {
    if (selectedSecrets.length === 0) return;
    
    setLoading(true);
    setError(null);
    try {
      const loadedSecrets = await api.getSecretsBatch(selectedSecrets);
      setSecrets(loadedSecrets);
      setOperation('edit');
    } catch (err: any) {
      setError(err.message || 'Failed to load secrets');
    } finally {
      setLoading(false);
    }
  };

  const handleBatchUpdate = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await api.updateSecretsBatch(secrets);
      setSuccess(`Successfully updated ${secrets.length} secret(s)`);
      setOperation(null);
      setSecrets([]);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to update secrets');
    } finally {
      setLoading(false);
    }
  };

  const handleBatchDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${selectedSecrets.length} secret(s)?`)) {
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await api.deleteSecretsBatch(selectedSecrets, forceDelete);
      setSuccess(`Successfully deleted ${selectedSecrets.length} secret(s)`);
      setOperation(null);
      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to delete secrets');
    } finally {
      setLoading(false);
    }
  };

  const handleSecretChange = (index: number, field: keyof Secret, value: any) => {
    setSecrets(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  if (selectedSecrets.length === 0) {
    return (
      <div className="batch-operations">
        <p className="info-text">Select secrets to perform batch operations</p>
      </div>
    );
  }

  return (
    <div className="batch-operations">
      <h4>Batch Operations ({selectedSecrets.length} selected)</h4>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {!operation && (
        <div className="batch-actions">
          <button
            className="btn btn-primary"
            onClick={handleLoadSecrets}
            disabled={loading}
          >
            Batch Edit
          </button>
          <button
            className="btn btn-danger"
            onClick={() => setOperation('delete')}
            disabled={loading}
          >
            Batch Delete
          </button>
        </div>
      )}

      {operation === 'edit' && secrets.length > 0 && (
        <div className="batch-edit">
          <div className="batch-edit-header">
            <h5>Editing {secrets.length} secret(s)</h5>
            <button
              className="btn btn-sm"
              onClick={() => {
                setOperation(null);
                setSecrets([]);
              }}
            >
              Cancel
            </button>
          </div>
          <div className="batch-secrets-list">
            {secrets.map((secret, index) => (
              <div key={secret.name} className="batch-secret-item">
                <h6>{secret.name}</h6>
                <div className="batch-field">
                  <label>Value</label>
                  <textarea
                    value={secret.value || ''}
                    onChange={(e) => handleSecretChange(index, 'value', e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="batch-field">
                  <label>Description</label>
                  <textarea
                    value={secret.description || ''}
                    onChange={(e) => handleSecretChange(index, 'description', e.target.value)}
                    rows={2}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="batch-edit-actions">
            <button
              className="btn btn-primary"
              onClick={handleBatchUpdate}
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Save All Changes'}
            </button>
          </div>
        </div>
      )}

      {operation === 'delete' && (
        <div className="batch-delete">
          <p>Are you sure you want to delete {selectedSecrets.length} secret(s)?</p>
          <div className="batch-delete-options">
            <label>
              <input
                type="checkbox"
                checked={forceDelete}
                onChange={(e) => setForceDelete(e.target.checked)}
              />
              Force delete (no recovery)
            </label>
          </div>
          <div className="batch-delete-actions">
            <button
              className="btn btn-danger"
              onClick={handleBatchDelete}
              disabled={loading}
            >
              {loading ? 'Deleting...' : 'Confirm Delete'}
            </button>
            <button
              className="btn btn-sm"
              onClick={() => {
                setOperation(null);
                setForceDelete(false);
              }}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchOperations;


