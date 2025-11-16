// Quick test script to verify AWS credentials work
require('dotenv').config({ path: './server/.env' });
const { SecretsManagerClient, ListSecretsCommand } = require('@aws-sdk/client-secrets-manager');

async function testConnection() {
  console.log('🔐 Testing AWS Connection...\n');
  
  // Check if credentials are set
  if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    console.error('❌ Error: AWS credentials not found in environment variables');
    console.log('\nMake sure server/.env contains:');
    console.log('AWS_ACCESS_KEY_ID=your_key');
    console.log('AWS_SECRET_ACCESS_KEY=your_secret');
    console.log('AWS_REGION=us-east-2');
    process.exit(1);
  }

  console.log('✅ Credentials found in .env file');
  console.log(`   Access Key ID: ${process.env.AWS_ACCESS_KEY_ID.substring(0, 8)}...`);
  console.log(`   Region: ${process.env.AWS_REGION || 'us-east-2'}\n`);

  try {
    const client = new SecretsManagerClient({
      region: process.env.AWS_REGION || 'us-east-2',
    });

    console.log('🔄 Attempting to connect to AWS Secrets Manager...\n');
    
    const command = new ListSecretsCommand({ MaxResults: 1 });
    const response = await client.send(command);
    
    console.log('✅ Successfully connected to AWS!');
    console.log(`   Found ${response.SecretList?.length || 0} secret(s) in your account\n`);
    console.log('🎉 Your AWS credentials are working correctly!');
    console.log('   You can now run: npm run dev\n');
    
  } catch (error) {
    console.error('❌ Connection failed:\n');
    
    if (error.name === 'InvalidUserCredentialsException' || error.name === 'UnrecognizedClientException') {
      console.error('   Invalid credentials. Please check your Access Key ID and Secret Access Key.');
    } else if (error.name === 'AccessDeniedException') {
      console.error('   Access denied. Your IAM user needs Secrets Manager permissions.');
      console.error('   Attach the "SecretsManagerReadWrite" policy to your IAM user.');
    } else {
      console.error(`   Error: ${error.message}`);
    }
    console.error(`   Error code: ${error.name}\n`);
    process.exit(1);
  }
}

testConnection();

