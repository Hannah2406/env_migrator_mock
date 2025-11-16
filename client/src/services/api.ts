import axios from 'axios';
import { Secret, SecretListItem, PaginatedSecrets } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  listSecrets: async (
    maxResults: number = 100,
    nextToken?: string,
    tagFilters?: Record<string, string>
  ): Promise<PaginatedSecrets> => {
    const params: any = { maxResults };
    if (nextToken) params.nextToken = nextToken;
    if (tagFilters && Object.keys(tagFilters).length > 0) {
      params.tagFilters = JSON.stringify(tagFilters);
    }
    const response = await apiClient.get<PaginatedSecrets>('/secrets', { params });
    return response.data;
  },

  searchSecrets: async (
    query: string,
    tagFilters?: Record<string, string>,
    limit: number = 100,
    nextToken?: string
  ): Promise<PaginatedSecrets> => {
    const params: any = { q: query, limit };
    if (nextToken) params.nextToken = nextToken;
    if (tagFilters && Object.keys(tagFilters).length > 0) {
      params.tagFilters = JSON.stringify(tagFilters);
    }
    const response = await apiClient.get<PaginatedSecrets>('/secrets/search', { params });
    return response.data;
  },

  getSecret: async (name: string): Promise<Secret> => {
    const response = await apiClient.get<Secret>(`/secrets/${encodeURIComponent(name)}`);
    return response.data;
  },

  getSecretsBatch: async (names: string[]): Promise<Secret[]> => {
    const response = await apiClient.post<{ secrets: Secret[] }>('/secrets/batch/get', { names });
    return response.data.secrets;
  },

  createSecret: async (secret: Secret): Promise<Secret> => {
    const response = await apiClient.post<Secret>('/secrets', secret);
    return response.data;
  },

  createSecretsBatch: async (secrets: Secret[]): Promise<Secret[]> => {
    const response = await apiClient.post<{ secrets: Secret[] }>('/secrets/batch/create', { secrets });
    return response.data.secrets;
  },

  updateSecret: async (name: string, secret: Partial<Secret>): Promise<Secret> => {
    const response = await apiClient.put<Secret>(`/secrets/${encodeURIComponent(name)}`, secret);
    return response.data;
  },

  updateSecretsBatch: async (secrets: Secret[]): Promise<Secret[]> => {
    const response = await apiClient.put<{ secrets: Secret[] }>('/secrets/batch/update', { secrets });
    return response.data.secrets;
  },

  deleteSecret: async (name: string, force: boolean = false): Promise<void> => {
    await apiClient.delete(`/secrets/${encodeURIComponent(name)}`, { params: { force } });
  },

  deleteSecretsBatch: async (names: string[], force: boolean = false): Promise<string[]> => {
    const response = await apiClient.post<{ deleted: string[] }>('/secrets/batch/delete', { names, force });
    return response.data.deleted;
  },

  generateEnvFile: async (secretNames: string[]): Promise<string> => {
    const response = await apiClient.post<{ content: string }>('/secrets/generate-env', { secretNames });
    return response.data.content;
  },
};


