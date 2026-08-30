import app from './app';
import { env } from './config/env';
import { prisma } from './config/database';

const startServer = async () => {
  try {
    // Test database connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    app.listen(env.port, () => {
      console.log(`🚀 Kivora AI Backend running on port ${env.port}`);
      console.log(`📍 Health check: http://localhost:${env.port}/api/health`);
      console.log(`🌍 Environment: ${env.nodeEnv}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
