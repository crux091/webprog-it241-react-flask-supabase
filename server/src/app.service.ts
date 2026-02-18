import { Injectable } from '@nestjs/common';

/**
 * Root Application Service
 * Provides general application functionality
 */
@Injectable()
export class AppService {
  /**
   * Get API health status
   */
  getHealth(): object {
    return {
      status: 'ok',
      message: 'Guest Book API is running',
      timestamp: new Date().toISOString(),
      version: '2.0.0',
    };
  }
}
