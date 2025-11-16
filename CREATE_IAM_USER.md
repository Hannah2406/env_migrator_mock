# How to Create an IAM User for AWS Secrets Manager

The user "hannahxu" doesn't exist in your AWS account. Here's how to create it:

## Step 1: Create the IAM User

1. Go to AWS Console → IAM
2. Click "Users" in the left sidebar
3. Click "Create user" button (top right)
4. Enter username: **hannahxu**
5. Click "Next"

## Step 2: Set Permissions

1. Select "Attach policies directly"
2. Search for and select: **SecretsManagerReadWrite**
   - This gives full access to Secrets Manager (create, read, update, delete)
3. Click "Next" → "Create user"

## Step 3: Create Access Key

1. Click on the newly created user **hannahxu**
2. Go to "Security credentials" tab
3. Scroll to "Access keys" section
4. Click "Create access key"
5. Choose "Command Line Interface (CLI)"
6. Click "Next" → "Create access key"
7. **Copy both:**
   - Access Key ID (starts with `AKIA...`)
   - Secret Access Key (click "Show" to reveal)
8. Click "Done"

## Step 4: Add to .env File

Add these to `server/.env`:
```env
AWS_ACCESS_KEY_ID=your_access_key_id_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
AWS_REGION=us-east-2
```

## Alternative: Use Root Account (Not Recommended)

If you want to use your root account credentials:
1. Click your account name (top right) → "Security credentials"
2. Scroll to "Access keys" → "Create access key"
3. **Warning:** Root account keys have full access - use with caution!

