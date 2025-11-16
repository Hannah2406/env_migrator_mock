import React, { useState, useEffect } from 'react';
import './App.css';
import SecretsList from './components/SecretsList';
import SecretForm from './components/SecretForm';
import BatchOperations from './components/BatchOperations';
import SearchBar from './components/SearchBar';
import TagFilter from './components/TagFilter';
import EnvGenerator from './components/EnvGenerator';
import { api } from './services/api';
import { Secret, SecretListItem } from './types';

function App() {
  const [secrets, setSecrets] = useState<SecretListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSecrets, setSelectedSecrets] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilters, setTagFilters] = useState<Record<string, string>>({});
  const [nextToken, setNextToken] = useState<string | undefined>();
  const [page, setPage] = useState(1);
  const [showBatchOps, setShowBatchOps] = useState(false);
  const [showEnvGenerator, setShowEnvGenerator] = useState(false);

  const loadSecrets = async (token?: string, reset: boolean = false) => {
    setLoading(true);
    setError(null);
    try {
      const params: any = {
        maxResults: 50,
      };
      
      if (token) {
        params.nextToken = token;
      }

      if (searchQuery) {
        const result = await api.searchSecrets(searchQuery, tagFilters, 50, token);
        if (reset) {
          setSecrets(result.secrets);
        } else {
          setSecrets(prev => [...prev, ...result.secrets]);
        }
        setNextToken(result.nextToken);
      } else {
        const result = await api.listSecrets(50, token, tagFilters);
        if (reset) {
          setSecrets(result.secrets);
        } else {
          setSecrets(prev => [...prev, ...result.secrets]);
        }
        setNextToken(result.nextToken);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load secrets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSecrets(undefined, true);
  }, [searchQuery, tagFilters]);

  const handleRefresh = () => {
    setPage(1);
    setNextToken(undefined);
    loadSecrets(undefined, true);
  };

  const handleLoadMore = () => {
    if (nextToken && !loading) {
      loadSecrets(nextToken, false);
    }
  };

  const handleSecretUpdate = () => {
    handleRefresh();
  };

  const handleToggleSelect = (name: string) => {
    setSelectedSecrets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(name)) {
        newSet.delete(name);
      } else {
        newSet.add(name);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedSecrets.size === secrets.length) {
      setSelectedSecrets(new Set());
    } else {
      setSelectedSecrets(new Set(secrets.map(s => s.name)));
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🔐 Env Manager - AWS Secrets Manager</h1>
        <p>Batch operations, search, and tag filtering for millions of secrets</p>
      </header>

      <div className="App-container">
        <div className="App-sidebar">
          <SearchBar 
            value={searchQuery} 
            onChange={setSearchQuery}
            placeholder="Search secrets..."
          />
          
          <TagFilter 
            tags={tagFilters}
            onChange={setTagFilters}
          />

          <div className="App-actions">
            <button 
              className="btn btn-primary"
              onClick={() => setShowBatchOps(!showBatchOps)}
            >
              {showBatchOps ? 'Hide' : 'Show'} Batch Operations
            </button>
            
            {selectedSecrets.size > 0 && (
              <button 
                className="btn btn-secondary"
                onClick={() => setShowEnvGenerator(!showEnvGenerator)}
              >
                {showEnvGenerator ? 'Hide' : 'Generate'} .env File
              </button>
            )}
          </div>

          {showBatchOps && (
            <BatchOperations
              selectedSecrets={Array.from(selectedSecrets)}
              onSuccess={handleSecretUpdate}
            />
          )}

          {showEnvGenerator && selectedSecrets.size > 0 && (
            <EnvGenerator
              secretNames={Array.from(selectedSecrets)}
            />
          )}
        </div>

        <div className="App-main">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="App-toolbar">
            <div className="selection-info">
              {selectedSecrets.size > 0 && (
                <span>{selectedSecrets.size} secret(s) selected</span>
              )}
            </div>
            <div className="toolbar-actions">
              <button 
                className="btn btn-sm"
                onClick={handleSelectAll}
              >
                {selectedSecrets.size === secrets.length ? 'Deselect All' : 'Select All'}
              </button>
              <button 
                className="btn btn-sm"
                onClick={handleRefresh}
                disabled={loading}
              >
                Refresh
              </button>
            </div>
          </div>

          <SecretsList
            secrets={secrets}
            loading={loading}
            selectedSecrets={selectedSecrets}
            onToggleSelect={handleToggleSelect}
            onUpdate={handleSecretUpdate}
            onDelete={handleSecretUpdate}
          />

          {nextToken && (
            <div className="load-more">
              <button 
                className="btn btn-primary"
                onClick={handleLoadMore}
                disabled={loading}
              >
                {loading ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}

          <SecretForm onSuccess={handleSecretUpdate} />
        </div>
      </div>
    </div>
  );
}

export default App;


