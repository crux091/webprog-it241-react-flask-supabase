import { Injectable } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ConfigService } from '../../config/config.service';

/**
 * Supabase Service
 * Manages Supabase database client connection
 */
@Injectable()
export class SupabaseService {
  private client: SupabaseClient;

  constructor(private readonly configService: ConfigService) {
    this.initializeClient();
  }

  /**
   * Initialize Supabase client with configuration
   */
  private initializeClient(): void {
    const supabaseUrl = this.configService.supabaseUrl;
    const supabaseKey = this.configService.supabaseAnonKey;

    this.client = createClient(supabaseUrl, supabaseKey);

    console.log('✅ Supabase client initialized successfully');
  }

  /**
   * Get Supabase client instance
   */
  getClient(): SupabaseClient {
    return this.client;
  }
}
