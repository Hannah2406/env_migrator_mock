import React, { useState } from 'react';
import './EnvGenerator.css';
import { api } from '../services/api';

interface EnvGeneratorProps {
  secretNames: string[];
}

const EnvGenerator: React.FC<EnvGeneratorProps> = ({ secretNames }) => {
  const [envContent, setEnvContent] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (secretNames.length === 0) return;

    setLoading(true);
    setError(null);
    try {
      const content = await api.generateEnvFile(secretNames);
      setEnvContent(content);
    } catch (err: any) {
      setError(err.message || 'Failed to generate .env file');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(envContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([envContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '.env';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="env-generator">
      <h4>.env File Generator</h4>
      <p className="info-text">
        Generate .env file for {secretNames.length} selected secret(s)
      </p>

      {error && <div className="error-message">{error}</div>}

      <div className="env-actions">
        <button
          className="btn btn-primary"
          onClick={handleGenerate}
          disabled={loading || secretNames.length === 0}
        >
          {loading ? 'Generating...' : 'Generate .env File'}
        </button>
      </div>

      {envContent && (
        <div className="env-content-container">
          <div className="env-content-header">
            <span>Generated .env content</span>
            <div className="env-content-actions">
              <button
                className="btn btn-sm"
                onClick={handleCopy}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                className="btn btn-sm"
                onClick={handleDownload}
              >
                Download
              </button>
            </div>
          </div>
          <textarea
            className="env-content"
            value={envContent}
            readOnly
            rows={Math.min(20, envContent.split('\n').length + 2)}
          />
        </div>
      )}
    </div>
  );
};

export default EnvGenerator;


