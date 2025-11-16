#!/bin/bash

# Script to create .env file for AWS credentials

ENV_FILE="server/.env"

if [ -f "$ENV_FILE" ]; then
    echo "⚠️  $ENV_FILE already exists!"
    echo "Edit it manually to add your AWS credentials."
    exit 1
fi

echo "🔐 Creating $ENV_FILE file..."
echo ""
echo "This file will contain your AWS credentials and is gitignored."
echo ""

cat > "$ENV_FILE" << 'EOF'
# AWS Configuration
# ⚠️ This file contains sensitive credentials and is gitignored
# It will NOT be committed to your GitHub repo

PORT=3001
AWS_REGION=us-east-2

# AWS Credentials
# Replace these with your actual credentials from AWS Console
# IAM → Users → hannahxu → Security credentials → Create access key
AWS_ACCESS_KEY_ID=your_access_key_id_here
AWS_SECRET_ACCESS_KEY=your_secret_access_key_here
EOF

echo "✅ Created $ENV_FILE"
echo ""
echo "📝 Next steps:"
echo "1. Open $ENV_FILE in your editor"
echo "2. Replace 'your_access_key_id_here' with your actual AWS Access Key ID"
echo "3. Replace 'your_secret_access_key_here' with your actual AWS Secret Access Key"
echo ""
echo "To get your credentials:"
echo "  AWS Console → IAM → Users → hannahxu → Security credentials → Create access key"
echo ""
echo "✅ The .env file is already in .gitignore and will NOT be committed to GitHub"

