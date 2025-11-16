# AWS Credentials Setup

Your application is configured to use **us-east-2 (Ohio)** region to match your AWS Console.

## Option 1: Environment Variables (Quickest)

Set these in your terminal before running the app:

```bash
export AWS_ACCESS_KEY_ID=your_access_key_here
export AWS_SECRET_ACCESS_KEY=your_secret_key_here
export AWS_REGION=us-east-2
```

Then run:
```bash
npm run dev
```

## Option 2: Install AWS CLI (Recommended for long-term)

1. **Install AWS CLI:**
   ```bash
   # macOS
   brew install awscli
   
   # Or download from: https://aws.amazon.com/cli/
   ```

2. **Configure credentials:**
   ```bash
   aws configure
   ```
   
   Enter:
   - AWS Access Key ID: (get from AWS Console → IAM → Users → Security credentials)
   - AWS Secret Access Key: (same location)
   - Default region: `us-east-2`
   - Default output format: `json`

## Option 3: Manual Credentials File

Create `~/.aws/credentials`:
```ini
[default]
aws_access_key_id = your_access_key_here
aws_secret_access_key = your_secret_key_here
```

Create `~/.aws/config`:
```ini
[default]
region = us-east-2
```

## Getting Your AWS Credentials

1. Go to AWS Console → IAM → Users → **hannahxu**
2. Click "Security credentials" tab
3. Click "Create access key"
4. Choose "Command Line Interface (CLI)"
5. Copy the Access Key ID and Secret Access Key

⚠️ **Important:** Your IAM user needs these permissions:
- `secretsmanager:ListSecrets`
- `secretsmanager:GetSecretValue`
- `secretsmanager:DescribeSecret`
- `secretsmanager:CreateSecret`
- `secretsmanager:UpdateSecret`
- `secretsmanager:PutSecretValue`
- `secretsmanager:DeleteSecret`
- `secretsmanager:TagResource`
- `secretsmanager:UntagResource`

Or attach the managed policy: `SecretsManagerReadWrite`

