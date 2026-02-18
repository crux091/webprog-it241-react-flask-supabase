/**
 * Comment type definition
 * Represents a guest book comment from the database
 */
export interface Comment {
  id: string
  name: string
  message: string
  created_at: string
}

/**
 * Create Comment DTO
 * Data structure for creating a new comment
 */
export interface CreateCommentDto {
  name: string
  message: string
}
