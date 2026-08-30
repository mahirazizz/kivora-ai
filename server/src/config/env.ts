import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const env = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
  jwtSecret: process.env.JWT_SECRET || 'default-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  // Fix: Use the correct variable name from .env
  geminiApiKey: process.env.AI_API_KEY || '', // Changed from GEMINI_API_KEY to AI_API_KEY
  aiModel: process.env.AI_MODEL || 'gemini-1.5-flash',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
} as const;

// Debug logs
console.log('📝 Environment Variables:');
console.log(`   PORT: ${env.port}`);
console.log(`   NODE_ENV: ${env.nodeEnv}`);
console.log(`   Gemini API Key: ${env.geminiApiKey ? '✅ Set' : '❌ Not set'}`);
console.log(`   AI Model: ${env.aiModel}`);
console.log(`   Database: ${env.databaseUrl ? '✅ Set' : '❌ Not set'}`);

// Validate required env vars
if (!env.jwtSecret || env.jwtSecret === 'default-secret-change-me') {
  console.warn('⚠️  WARNING: JWT_SECRET is using default value. Change this in production!');
}

if (!env.geminiApiKey) {
  console.warn('⚠️  WARNING: AI_API_KEY is not set. AI generation will not work!');
}
