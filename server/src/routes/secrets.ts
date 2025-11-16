import { Router, Request, Response } from 'express';
import { secretsService } from '../services/awsSecretsService';

export const secretsRouter = Router();

// List secrets with pagination and filtering
secretsRouter.get('/', async (req: Request, res: Response) => {
  try {
    const maxResults = parseInt(req.query.maxResults as string) || 100;
    const nextToken = req.query.nextToken as string | undefined;
    const tagFilters = req.query.tagFilters
      ? JSON.parse(req.query.tagFilters as string)
      : undefined;
    const namePattern = req.query.namePattern as string | undefined;

    const filters = {
      ...(tagFilters && { tagFilters }),
      ...(namePattern && { namePattern }),
    };

    const result = await secretsService.listSecrets(maxResults, nextToken, filters);
    res.json(result);
  } catch (error: any) {
    console.error('Error in listSecrets route:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to list secrets',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Search secrets
secretsRouter.get('/search', async (req: Request, res: Response) => {
  try {
    const query = req.query.q as string;
    const limit = parseInt(req.query.limit as string) || 100;
    const nextToken = req.query.nextToken as string | undefined;
    const tagFilters = req.query.tagFilters
      ? JSON.parse(req.query.tagFilters as string)
      : undefined;

    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const result = await secretsService.searchSecrets(query, tagFilters, limit, nextToken);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to search secrets' });
  }
});

// Get single secret
secretsRouter.get('/:name', async (req: Request, res: Response) => {
  try {
    const secret = await secretsService.getSecret(req.params.name);
    res.json(secret);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to get secret' });
  }
});

// Get multiple secrets (batch)
secretsRouter.post('/batch/get', async (req: Request, res: Response) => {
  try {
    const { names } = req.body;
    if (!Array.isArray(names) || names.length === 0) {
      return res.status(400).json({ error: 'Names array is required' });
    }

    const secrets = await secretsService.getSecretsBatch(names);
    res.json({ secrets });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to get secrets' });
  }
});

// Create single secret
secretsRouter.post('/', async (req: Request, res: Response) => {
  try {
    const secret = await secretsService.createSecret(req.body);
    res.status(201).json(secret);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to create secret' });
  }
});

// Create multiple secrets (batch)
secretsRouter.post('/batch/create', async (req: Request, res: Response) => {
  try {
    const { secrets } = req.body;
    if (!Array.isArray(secrets) || secrets.length === 0) {
      return res.status(400).json({ error: 'Secrets array is required' });
    }

    const createdSecrets = await secretsService.createSecretsBatch(secrets);
    res.status(201).json({ secrets: createdSecrets });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to create secrets' });
  }
});

// Update single secret
secretsRouter.put('/:name', async (req: Request, res: Response) => {
  try {
    const secret = await secretsService.updateSecret({
      name: req.params.name,
      ...req.body,
    });
    res.json(secret);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to update secret' });
  }
});

// Update multiple secrets (batch)
secretsRouter.put('/batch/update', async (req: Request, res: Response) => {
  try {
    const { secrets } = req.body;
    if (!Array.isArray(secrets) || secrets.length === 0) {
      return res.status(400).json({ error: 'Secrets array is required' });
    }

    const updatedSecrets = await secretsService.updateSecretsBatch(secrets);
    res.json({ secrets: updatedSecrets });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to update secrets' });
  }
});

// Delete single secret
secretsRouter.delete('/:name', async (req: Request, res: Response) => {
  try {
    const forceDelete = req.query.force === 'true';
    await secretsService.deleteSecret(req.params.name, forceDelete);
    res.json({ message: 'Secret deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to delete secret' });
  }
});

// Delete multiple secrets (batch)
secretsRouter.post('/batch/delete', async (req: Request, res: Response) => {
  try {
    const { names, force } = req.body;
    if (!Array.isArray(names) || names.length === 0) {
      return res.status(400).json({ error: 'Names array is required' });
    }

    const deletedNames = await secretsService.deleteSecretsBatch(names, force === true);
    res.json({ deleted: deletedNames });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to delete secrets' });
  }
});

// Generate .env file
secretsRouter.post('/generate-env', async (req: Request, res: Response) => {
  try {
    const { secretNames } = req.body;
    if (!Array.isArray(secretNames) || secretNames.length === 0) {
      return res.status(400).json({ error: 'Secret names array is required' });
    }

    const envContent = await secretsService.generateEnvFile(secretNames);
    res.json({ content: envContent });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to generate .env file' });
  }
});

