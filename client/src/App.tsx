import { useState, useEffect } from 'react'
import CommentForm from './components/CommentForm'
import CommentList from './components/CommentList'
import { ApiService } from './services/api.service'
import { Comment } from './types/comment'
import './App.css'

/**
 * Main App Component
 * Guest Book Application - Manages state and renders UI
 */
function App() {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  /**
   * Fetch all comments from the API
   */
  const fetchComments = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await ApiService.getComments()
      setComments(data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load comments'
      setError(errorMessage)
      console.error('Error fetching comments:', err)
    } finally {
      setLoading(false)
    }
  }

  /**
   * Load comments when component mounts
   */
  useEffect(() => {
    fetchComments()
  }, [])

  /**
   * Handle new comment creation
   * Refresh the comments list
   */
  const handleCommentCreated = () => {
    fetchComments()
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Guest Book</h1>
          <p className="app-subtitle">Leave your mark, share your thoughts</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="content-wrapper">
          {/* Comment Form Section */}
          <section className="form-section">
            <CommentForm onCommentCreated={handleCommentCreated} />
          </section>

          {/* Comments Display Section */}
          <section className="comments-section">
            <div className="section-header">
              <h2 className="section-title">Recent Messages</h2>
              <span className="comment-count">{comments.length} {comments.length === 1 ? 'message' : 'messages'}</span>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="loading-container">
                <div className="loading-spinner"></div>
                <p className="loading-text">Loading messages...</p>
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="error-container">
                <p className="error-text">⚠️ {error}</p>
                <button onClick={fetchComments} className="retry-button">
                  Retry
                </button>
              </div>
            )}

            {/* Comments List */}
            {!loading && !error && (
              <CommentList comments={comments} />
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with React, NestJS & Supabase</p>
      </footer>
    </div>
  )
}

export default App
