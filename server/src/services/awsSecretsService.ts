import {
  SecretsManagerClient,
  ListSecretsCommand,
  GetSecretValueCommand,
  CreateSecretCommand,
  UpdateSecretCommand,
  DeleteSecretCommand,
  DescribeSecretCommand,
  PutSecretValueCommand,
  TagResourceCommand,
  UntagResourceCommand,
  BatchGetSecretValueCommand,
} from '@aws-sdk/client-secrets-manager';
import { z } from 'zod';

const client = new SecretsManagerClient({
  region: process.env.AWS_REGION || 'us-east-2',
});

export interface Secret {
  name: string;
  value?: string;
  description?: string;
  tags?: Record<string, string>;
  arn?: string;
  lastChangedDate?: Date;
  lastAccessedDate?: Date;
}

export interface SecretListItem {
  name: string;
  arn: string;
  description?: string;
  tags?: Array<{ Key: string; Value: string }>;
  lastChangedDate?: Date;
  lastAccessedDate?: Date;
}

export interface PaginatedSecrets {
  secrets: SecretListItem[];
  nextToken?: string;
  totalCount?: number;
}

export interface SearchFilters {
  tagFilters?: Record<string, string>;
  namePattern?: string;
  descriptionPattern?: string;
}

const SecretSchema = z.object({
  name: z.string().min(1),
  value: z.string().optional(),
  description: z.string().optional(),
  tags: z.record(z.string()).optional(),
});

export class AWSSecretsService {
  /**
   * List secrets with pagination and filtering
   */
  async listSecrets(
    maxResults: number = 100,
    nextToken?: string,
    filters?: SearchFilters
  ): Promise<PaginatedSecrets> {
    try {
      const awsFilters = this.buildFilters(filters);
      const commandParams: any = {
        MaxResults: maxResults,
      };
      
      if (nextToken) {
        commandParams.NextToken = nextToken;
      }
      
      if (awsFilters.length > 0) {
        commandParams.Filters = awsFilters;
      }

      const command = new ListSecretsCommand(commandParams);
      const response = await client.send(command);
      
      return {
        secrets: (response.SecretList || []).map((secret) => ({
          name: secret.Name || '',
          arn: secret.ARN || '',
          description: secret.Description,
          tags: secret.Tags,
          lastChangedDate: secret.LastChangedDate,
          lastAccessedDate: secret.LastAccessedDate,
        })),
        nextToken: response.NextToken,
        totalCount: response.SecretList?.length,
      };
    } catch (error) {
      console.error('Error listing secrets:', error);
      throw error;
    }
  }

  /**
   * Get secret value by name
   */
  async getSecret(name: string): Promise<Secret> {
    try {
      const [valueResponse, describeResponse] = await Promise.all([
        client.send(new GetSecretValueCommand({ SecretId: name })),
        client.send(new DescribeSecretCommand({ SecretId: name })),
      ]);

      const tags = describeResponse.Tags?.reduce(
        (acc, tag) => {
          if (tag.Key && tag.Value) {
            acc[tag.Key] = tag.Value;
          }
          return acc;
        },
        {} as Record<string, string>
      );

      return {
        name: describeResponse.Name || name,
        value: valueResponse.SecretString,
        description: describeResponse.Description,
        tags,
        arn: describeResponse.ARN,
        lastChangedDate: describeResponse.LastChangedDate,
        lastAccessedDate: describeResponse.LastAccessedDate,
      };
    } catch (error) {
      console.error(`Error getting secret ${name}:`, error);
      throw error;
    }
  }

  /**
   * Get multiple secrets by names (batch operation)
   */
  async getSecretsBatch(names: string[]): Promise<Secret[]> {
    try {
      const results = await Promise.allSettled(
        names.map((name) => this.getSecret(name))
      );

      return results
        .filter((result) => result.status === 'fulfilled')
        .map((result) => (result as PromiseFulfilledResult<Secret>).value);
    } catch (error) {
      console.error('Error getting secrets batch:', error);
      throw error;
    }
  }

  /**
   * Create a new secret
   */
  async createSecret(secret: Secret): Promise<Secret> {
    try {
      SecretSchema.parse(secret);

      const tags = secret.tags
        ? Object.entries(secret.tags).map(([Key, Value]) => ({ Key, Value }))
        : undefined;

      const command = new CreateSecretCommand({
        Name: secret.name,
        SecretString: secret.value || '',
        Description: secret.description,
        Tags: tags,
      });

      const response = await client.send(command);

      return {
        name: response.Name || secret.name,
        arn: response.ARN,
        description: secret.description,
        tags: secret.tags,
      };
    } catch (error) {
      console.error(`Error creating secret ${secret.name}:`, error);
      throw error;
    }
  }

  /**
   * Create multiple secrets (batch operation)
   */
  async createSecretsBatch(secrets: Secret[]): Promise<Secret[]> {
    try {
      const results = await Promise.allSettled(
        secrets.map((secret) => this.createSecret(secret))
      );

      return results
        .filter((result) => result.status === 'fulfilled')
        .map((result) => (result as PromiseFulfilledResult<Secret>).value);
    } catch (error) {
      console.error('Error creating secrets batch:', error);
      throw error;
    }
  }

  /**
   * Update an existing secret
   */
  async updateSecret(secret: Secret): Promise<Secret> {
    try {
      if (!secret.name) {
        throw new Error('Secret name is required');
      }

      const updates: any = { SecretId: secret.name };

      if (secret.value !== undefined) {
        updates.SecretString = secret.value;
      }

      if (secret.description !== undefined) {
        updates.Description = secret.description;
      }

      const command = new PutSecretValueCommand(updates);
      await client.send(command);

      // Update tags if provided
      if (secret.tags) {
        const currentSecret = await this.getSecret(secret.name);
        const currentTags = currentSecret.tags || {};
        const newTags = secret.tags;

        // Remove tags that are not in newTags
        const tagsToRemove = Object.keys(currentTags).filter(
          (key) => !(key in newTags)
        );
        if (tagsToRemove.length > 0) {
          await client.send(
            new UntagResourceCommand({
              SecretId: secret.name,
              TagKeys: tagsToRemove,
            })
          );
        }

        // Add/update tags
        const tagsToAdd = Object.entries(newTags).map(([Key, Value]) => ({
          Key,
          Value,
        }));
        if (tagsToAdd.length > 0) {
          await client.send(
            new TagResourceCommand({
              SecretId: secret.name,
              Tags: tagsToAdd,
            })
          );
        }
      }

      return await this.getSecret(secret.name);
    } catch (error) {
      console.error(`Error updating secret ${secret.name}:`, error);
      throw error;
    }
  }

  /**
   * Update multiple secrets (batch operation)
   */
  async updateSecretsBatch(secrets: Secret[]): Promise<Secret[]> {
    try {
      const results = await Promise.allSettled(
        secrets.map((secret) => this.updateSecret(secret))
      );

      return results
        .filter((result) => result.status === 'fulfilled')
        .map((result) => (result as PromiseFulfilledResult<Secret>).value);
    } catch (error) {
      console.error('Error updating secrets batch:', error);
      throw error;
    }
  }

  /**
   * Delete a secret
   */
  async deleteSecret(name: string, forceDelete: boolean = false): Promise<void> {
    try {
      const command = new DeleteSecretCommand({
        SecretId: name,
        ForceDeleteWithoutRecovery: forceDelete,
      });

      await client.send(command);
    } catch (error) {
      console.error(`Error deleting secret ${name}:`, error);
      throw error;
    }
  }

  /**
   * Delete multiple secrets (batch operation)
   */
  async deleteSecretsBatch(names: string[], forceDelete: boolean = false): Promise<string[]> {
    try {
      const results = await Promise.allSettled(
        names.map((name) => this.deleteSecret(name, forceDelete))
      );

      return results
        .filter((result) => result.status === 'fulfilled')
        .map((_, index) => names[index]);
    } catch (error) {
      console.error('Error deleting secrets batch:', error);
      throw error;
    }
  }

  /**
   * Search secrets by name pattern and tags
   */
  async searchSecrets(
    query: string,
    tagFilters?: Record<string, string>,
    limit: number = 100,
    nextToken?: string
  ): Promise<PaginatedSecrets> {
    const filters: SearchFilters = {
      namePattern: query,
      ...(tagFilters && { tagFilters }),
    };

    return this.listSecrets(limit, nextToken, filters);
  }

  /**
   * Generate .env file content from secrets
   */
  async generateEnvFile(secretNames: string[]): Promise<string> {
    try {
      const secrets = await this.getSecretsBatch(secretNames);
      
      return secrets
        .map((secret) => {
          if (secret.value) {
            // Handle multi-line values
            const escapedValue = secret.value.replace(/"/g, '\\"').replace(/\n/g, '\\n');
            return `${secret.name}="${escapedValue}"`;
          }
          return `${secret.name}=`;
        })
        .join('\n');
    } catch (error) {
      console.error('Error generating .env file:', error);
      throw error;
    }
  }

  /**
   * Build AWS filters from search filters
   */
  private buildFilters(filters?: SearchFilters): any[] {
    const awsFilters: any[] = [];

    if (filters?.tagFilters) {
      Object.entries(filters.tagFilters).forEach(([key, value]) => {
        awsFilters.push({
          Key: 'tag-key',
          Values: [key],
        });
        awsFilters.push({
          Key: 'tag-value',
          Values: [value],
        });
      });
    }

    if (filters?.namePattern) {
      awsFilters.push({
        Key: 'name',
        Values: [filters.namePattern],
      });
    }

    return awsFilters;
  }
}

export const secretsService = new AWSSecretsService();

