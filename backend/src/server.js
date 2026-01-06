import app from './app.js';
import { connectDatabase } from './config/database.js';
import { config } from './config/env.js';

/**
 * Start the Express server
 */
const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();
    
    // Start server
    const server = app.listen(config.PORT, () => {
      console.log(`
🚀 Expense Tracker API Server Started
📍 Environment: ${config.NODE_ENV}
🌐 Server running on port ${config.PORT}
🔗 API Base URL: http://localhost:${config.PORT}/api/v1
📊 Health Check: http://localhost:${config.PORT}/health
      `);
    });

    // Graceful shutdown
    const gracefulShutdown = (signal) => {
      console.log(`\n${signal} received. Starting graceful shutdown...`);
      
      server.close(async () => {
        console.log('HTTP server closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();