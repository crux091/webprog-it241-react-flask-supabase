import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

/**
 * Data Transfer Object for creating a comment
 * Validates incoming request data
 */
export class CreateCommentDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(100, { message: 'Name must be 100 characters or less' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Message is required' })
  @MaxLength(500, { message: 'Message must be 500 characters or less' })
  message: string;
}
