export interface Secret {
  name: string;
  value?: string;
  description?: string;
  tags?: Record<string, string>;
  arn?: string;
  lastChangedDate?: string;
  lastAccessedDate?: string;
}

export interface SecretListItem {
  name: string;
  arn: string;
  description?: string;
  tags?: Array<{ Key: string; Value: string }>;
  lastChangedDate?: string;
  lastAccessedDate?: string;
}

export interface PaginatedSecrets {
  secrets: SecretListItem[];
  nextToken?: string;
  totalCount?: number;
}


