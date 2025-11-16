# Add Secrets Manager Permissions

Your AWS credentials are working! ✅ But your IAM user needs permissions to access Secrets Manager.

## Quick Fix:

1. **Go to AWS Console → IAM**
2. **Click "Users"** in the left sidebar
3. **Find and click your IAM user** (the one you created the access key for)
4. **Click "Add permissions"** button (or go to "Permissions" tab)
5. **Select "Attach policies directly"**
6. **Search for:** `SecretsManagerReadWrite`
7. **Check the box** next to "SecretsManagerReadWrite"
8. **Click "Add permissions"**

## What this policy gives you:

- ✅ List secrets
- ✅ Get secret values
- ✅ Create secrets
- ✅ Update secrets
- ✅ Delete secrets
- ✅ Tag management

## After adding permissions:

Run the test again:
```bash
cd server && node test-aws-connection.js
```

Or just start the app:
```bash
npm run dev
```

