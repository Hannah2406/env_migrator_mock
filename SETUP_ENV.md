# Setting Up Your .env File

## ✅ Your .env file is already gitignored!

The `.gitignore` file is configured to prevent `.env` files from being committed to your GitHub repo.

## Step 1: Create the .env file

Create a file called `.env` in the `server/` directory:

```bash
cd server
touch .env
```

Or create it manually in your editor.

## Step 2: Add your AWS credentials

Open `server/.env` and add your credentials:

```env
PORT=3001
AWS_REGION=us-east-2
AWS_ACCESS_KEY_ID=your_actual_access_key_here
AWS_SECRET_ACCESS_KEY=your_actual_secret_key_here
```

## Step 3: Get your AWS credentials

1. Go to [AWS Console](https://console.aws.amazon.com) → IAM → Users → **hannahxu**
2. Click the **"Security credentials"** tab
3. Scroll to **"Access keys"** section
4. Click **"Create access key"**
5. Choose **"Command Line Interface (CLI)"**
6. Copy both:
   - **Access Key ID** → goes in `AWS_ACCESS_KEY_ID`
   - **Secret Access Key** → goes in `AWS_SECRET_ACCESS_KEY`

## Step 4: Verify it's gitignored

Check that your `.env` file won't be committed:

```bash
git status
```

You should NOT see `server/.env` in the list. If you do, the `.gitignore` isn't working properly.

## Security Notes

- ✅ `.env` files are in `.gitignore` - they won't be committed
- ✅ Only `.env.example` (template) will be in the repo
- ⚠️ Never share your `.env` file or commit it
- ⚠️ If you accidentally commit it, rotate your AWS keys immediately

## That's it!

Once you've created `server/.env` with your credentials, just run:

```bash
npm run dev
```

The AWS SDK will automatically read the credentials from the environment variables loaded by `dotenv`.

