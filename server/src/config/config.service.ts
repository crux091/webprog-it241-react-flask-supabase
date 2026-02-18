import { Injectable } from '@nestjs/common';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '../.env' });

/**
 * Configuration Service
 * Centralized access to environment variables
 */
@Injectable()
export class ConfigService {
  /**
   * Get environment variable value
   */
  get(key: string): string {
    return process.env[key];
  }

  /**
   * Get Supabase URL
   */
  get supabaseUrl(): string {
    const url = this.get('SUPABASE_URL');
    if (!url) {
      throw new Error('SUPABASE_URL is not defined in environment variables');
    }
    return url;
  }

  /**
   * Get Supabase Anonymous Key
   */
  get supabaseAnonKey(): string {
    const key = this.get('SUPABASE_ANON_KEY');
    if (!key) {
      throw new Error('SUPABASE_ANON_KEY is not defined in environment variables');
    }
    return key;
  }

  /**
   * Get Supabase Service Role Key (optional - for admin operations)
   */
  get supabaseServiceKey(): string {
    return this.get('SUPABASE_SERVICE_KEY');
  }

  /**
   * Get server port
   */
  get port(): number {
    return parseInt(this.get('PORT') || '4000', 10);
  }

  /**
   * Get client URL
   */
  get clientUrl(): string {
    return this.get('CLIENT_URL') || 'http://localhost:3000';
  }
}
