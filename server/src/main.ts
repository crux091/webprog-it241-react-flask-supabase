import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config({ path: '../.env' });

/**
 * Bootstrap the NestJS application
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for frontend communication
  app.enableCors({
    origin: [
      'http://localhost:3000', // Local development
      /\.railway\.app$/, // Railway deployments
      /\.vercel\.app$/, // Vercel deployments
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Enable global validation pipes for DTO validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties that don't have decorators
      forbidNonWhitelisted: true, // Throw error if non-whitelisted properties exist
      transform: true, // Automatically transform payloads to DTO instances
    }),
  );

  // Get port from environment or use default
  const port = process.env.PORT || 4000;

  await app.listen(port);

  console.log(`
  ╔════════════════════════════════════════╗
  ║  Guest Book Server is running!         ║
  ║  Port: ${port}                            ║
  ║  Environment: ${process.env.NODE_ENV || 'development'}              ║
  ╚════════════════════════════════════════╝
  `);
}

bootstrap();
