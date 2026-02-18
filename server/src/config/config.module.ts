import { Module, Global } from '@nestjs/common';
import { ConfigService } from './config.service';

/**
 * Configuration Module
 * Provides environment configuration throughout the application
 */
@Global()
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}
