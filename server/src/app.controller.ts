import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * Root Application Controller
 * Handles general API routes
 */
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * GET /
   * Health check endpoint
   */
  @Get()
  getHealth(): object {
    return this.appService.getHealth();
  }
}
