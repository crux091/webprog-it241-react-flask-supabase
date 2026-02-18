import axios from 'axios'
import { Comment, CreateCommentDto } from '../types/comment'

/**
 * API Service
 * Handles all HTTP requests to the backend server
 */

// Get API URL from environment variable or use default
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

/**
 * Create an axios instance with default configuration
 */
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
})

/**
 * API Service class with methods for comment operations
 */
export class ApiService {
  /**
   * Fetch all comments from the server
   * @returns Promise<Comment[]> - Array of comments sorted by newest first
   */
  static async getComments(): Promise<Comment[]> {
    try {
      const response = await apiClient.get<Comment[]>('/comments')
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Failed to fetch comments')
      }
      throw new Error('An unexpected error occurred while fetching comments')
    }
  }

  /**
   * Create a new comment
   * @param commentData - The comment data (name and message)
   * @returns Promise<Comment> - The newly created comment
   */
  static async createComment(commentData: CreateCommentDto): Promise<Comment> {
    try {
      const response = await apiClient.post<Comment>('/comments', commentData)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Failed to create comment')
      }
      throw new Error('An unexpected error occurred while creating the comment')
    }
  }
}
