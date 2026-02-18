import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Comment } from './entities/comment.entity';
import { SupabaseService } from './supabase/supabase.service';

/**
 * Comments Service
 * Business logic for guest book comments
 */
@Injectable()
export class CommentsService {
  constructor(private readonly supabaseService: SupabaseService) {}

  /**
   * Create a new comment
   */
  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    try {
      const supabase = this.supabaseService.getClient();

      const { data, error } = await supabase
        .from('comments')
        .insert([
          {
            name: createCommentDto.name,
            message: createCommentDto.message,
          },
        ])
        .select()
        .single();

      if (error) {
        throw new InternalServerErrorException(
          `Failed to create comment: ${error.message}`,
        );
      }

      return data;
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An unexpected error occurred while creating the comment',
      );
    }
  }

  /**
   * Fetch all comments (sorted by newest first)
   */
  async findAll(): Promise<Comment[]> {
    try {
      const supabase = this.supabaseService.getClient();

      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw new InternalServerErrorException(
          `Failed to fetch comments: ${error.message}`,
        );
      }

      return data || [];
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An unexpected error occurred while fetching comments',
      );
    }
  }
}
