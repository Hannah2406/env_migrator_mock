#!/bin/bash

echo "🔐 AWS Credentials Setup for Env Manager"
echo "=========================================="
echo ""
echo "This script will help you set up AWS credentials."
echo ""

# Check if AWS CLI is installed
if command -v aws &> /dev/null; then
    echo "✅ AWS CLI is installed"
    echo ""
    echo "Run: aws configure"
    echo "Enter your credentials when prompted."
    echo ""
    echo "Or set environment variables manually:"
    echo "export AWS_ACCESS_KEY_ID=your_key"
    echo "export AWS_SECRET_ACCESS_KEY=your_secret"
    echo "export AWS_REGION=us-east-2"
else
    echo "⚠️  AWS CLI is not installed"
    echo ""
    echo "Option 1: Install AWS CLI"
    echo "  brew install awscli"
    echo ""
    echo "Option 2: Set environment variables manually"
    echo "  export AWS_ACCESS_KEY_ID=your_access_key"
    echo "  export AWS_SECRET_ACCESS_KEY=your_secret_key"
    echo "  export AWS_REGION=us-east-2"
    echo ""
    echo "To get your credentials:"
    echo "  1. Go to AWS Console → IAM → Users → hannahxu"
    echo "  2. Click 'Security credentials' → 'Create access key'"
    echo "  3. Copy the Access Key ID and Secret Access Key"
    echo ""
fi

echo ""
echo "After setting credentials, run: npm run dev"

