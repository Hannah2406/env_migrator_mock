# Quick Start Guide

## Step 1: Configure AWS Credentials

You need AWS credentials to access Secrets Manager. Choose one method:

### Option A: AWS CLI (Recommended)
```bash
aws configure
```
Enter your:
- AWS Access Key ID
- AWS Secret Access Key  
- Default region (e.g., us-east-1)
- Default output format (json)

### Option B: Environment Variables
```bash
export AWS_ACCESS_KEY_ID=your_access_key
export AWS_SECRET_ACCESS_KEY=your_secret_key
export AWS_REGION=us-east-1
```

## Step 2: Run the Application

From the project root directory:

```bash
npm run dev
```

This will start:
- **Backend server** on http://localhost:3001
- **Frontend app** on http://localhost:3000

The browser should automatically open to http://localhost:3000

## Troubleshooting

### If you get AWS credential errors:
- Make sure AWS credentials are configured (see Step 1)
- Check that your IAM user/role has Secrets Manager permissions

### If ports are already in use:
- Change PORT in `server/.env` (default: 3001)
- React will automatically use a different port if 3000 is taken

### To run separately:
```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - Frontend  
cd client && npm start
```

