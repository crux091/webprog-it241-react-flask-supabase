import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommentsModule } from './comments/comments.module';
import { ConfigModule } from './config/config.module';

/**
 * Root Application Module
 * Imports all feature modules and provides global configuration
 */
@Module({
  imports: [
    ConfigModule, // Environment configuration
    CommentsModule, // Comments feature module
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
