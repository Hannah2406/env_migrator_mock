# Env Manager - AWS Secrets Manager

A powerful web application for managing AWS Secrets Manager secrets with batch operations, search, tag filtering, and automatic .env file generation.

## Features

- ✅ **Batch Operations**: Add, edit, and delete multiple secrets at once
- ✅ **Advanced Search**: Search secrets by name pattern
- ✅ **Tag Filtering**: Filter secrets by tags for better organization
- ✅ **Pagination**: Optimized for millions of secrets with efficient pagination
- ✅ **Indexed Queries**: Fast retrieval using AWS Secrets Manager's indexed queries
- ✅ **.env File Generation**: Automatically generate .env files from selected secrets
- ✅ **Modern UI**: Beautiful, responsive React interface
- ✅ **TypeScript**: Full type safety across frontend and backend

## Tech Stack

- **Frontend**: React 18, TypeScript, CSS3
- **Backend**: Node.js, Express, TypeScript
- **AWS Integration**: AWS SDK v3 (Secrets Manager)
- **Build Tools**: React Scripts, TypeScript Compiler

## Prerequisites

- Node.js 16+ and npm
- AWS Account with Secrets Manager access
- AWS CLI configured with appropriate credentials
- AWS IAM permissions for Secrets Manager operations

## Installation

1. Install all dependencies:

```bash
npm run install:all
```

Or install separately:

```bash
# Root dependencies
npm install

# Backend dependencies
cd server && npm install

# Frontend dependencies
cd ../client && npm install
```

## Configuration

1. Set up AWS credentials (one of the following):

   - AWS CLI: `aws configure`
   - Environment variables: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`
   - IAM role (if running on EC2)

2. Create `.env` file in the `server` directory:

```env
PORT=3001
AWS_REGION=us-east-1
```

3. (Optional) Create `.env` file in the `client` directory for custom API URL:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

## Running the Application

### Development Mode

Run both frontend and backend concurrently:

```bash
npm run dev
```

Or run separately:

```bash
# Terminal 1 - Backend
npm run dev:server

# Terminal 2 - Frontend
npm run dev:client
```

- Backend: http://localhost:3001
- Frontend: http://localhost:3000

### Production Build

```bash
npm run build
```

Then start the server:

```bash
cd server && npm start
```

## API Endpoints

### Secrets Management

- `GET /api/secrets` - List secrets (with pagination and filtering)
- `GET /api/secrets/search?q=query` - Search secrets
- `GET /api/secrets/:name` - Get single secret
- `POST /api/secrets` - Create secret
- `PUT /api/secrets/:name` - Update secret
- `DELETE /api/secrets/:name` - Delete secret

### Batch Operations

- `POST /api/secrets/batch/get` - Get multiple secrets
- `POST /api/secrets/batch/create` - Create multiple secrets
- `PUT /api/secrets/batch/update` - Update multiple secrets
- `POST /api/secrets/batch/delete` - Delete multiple secrets

### Utilities

- `POST /api/secrets/generate-env` - Generate .env file content
- `GET /health` - Health check

## Usage

1. **View Secrets**: The main page displays all secrets with pagination
2. **Search**: Use the search bar to find secrets by name
3. **Filter by Tags**: Add tag filters in the sidebar to narrow down results
4. **Select Secrets**: Check boxes to select secrets for batch operations
5. **Batch Edit**: Select multiple secrets and use "Batch Edit" to update them
6. **Batch Delete**: Select multiple secrets and use "Batch Delete" to remove them
7. **Generate .env**: Select secrets and generate a .env file with their values
8. **Create Secret**: Click "Create New Secret" to add a new secret

## Performance Optimizations

- **Pagination**: Loads secrets in batches (default: 50 per page)
- **Indexed Queries**: Uses AWS Secrets Manager's built-in indexing
- **Efficient Filtering**: Server-side filtering reduces data transfer
- **Batch Operations**: Parallel processing for multiple secrets
- **Lazy Loading**: Load more secrets on demand

## Security Considerations

- Never commit `.env` files or AWS credentials
- Use IAM roles with least privilege principle
- Enable AWS CloudTrail for audit logging
- Consider using AWS Secrets Manager rotation for sensitive values
- Use HTTPS in production

## Project Structure

```
env_migrator/
├── server/                 # Backend Express server
│   ├── src/
│   │   ├── index.ts       # Server entry point
│   │   ├── routes/        # API routes
│   │   └── services/      # AWS Secrets Manager service
│   ├── package.json
│   └── tsconfig.json
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API client
│   │   └── types.ts       # TypeScript types
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
├── package.json           # Root package.json
└── README.md
```

## Troubleshooting

### AWS Credentials Not Found

- Ensure AWS CLI is configured: `aws configure`
- Or set environment variables: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`

### CORS Errors

- Ensure backend is running on port 3001
- Check that `REACT_APP_API_URL` matches your backend URL

### Secrets Not Loading

- Verify AWS IAM permissions for Secrets Manager
- Check AWS region configuration
- Review browser console and server logs for errors

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

