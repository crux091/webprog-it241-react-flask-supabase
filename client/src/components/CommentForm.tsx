import { useState } from 'react'
import { ApiService } from '../services/api.service'
import './CommentForm.css'

interface CommentFormProps {
  onCommentCreated: () => void
}

/**
 * CommentForm Component
 * Form for creating new guest book comments
 */
function CommentForm({ onCommentCreated }: CommentFormProps) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!name.trim() || !message.trim()) {
      setError('Please fill in all fields')
      return
    }

    if (name.trim().length > 100) {
      setError('Name must be 100 characters or less')
      return
    }

    if (message.trim().length > 500) {
      setError('Message must be 500 characters or less')
      return
    }

    try {
      setSubmitting(true)
      setError(null)

      // Create the comment
      await ApiService.createComment({
        name: name.trim(),
        message: message.trim(),
      })

      // Clear form
      setName('')
      setMessage('')

      // Notify parent component
      onCommentCreated()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to submit comment'
      setError(errorMessage)
      console.error('Error creating comment:', err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="comment-form-container">
      <h2 className="form-title">Leave a Message</h2>
      
      <form onSubmit={handleSubmit} className="comment-form">
        {/* Name Input */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className="form-input"
            maxLength={100}
            disabled={submitting}
            required
          />
          <span className="char-count">{name.length}/100</span>
        </div>

        {/* Message Textarea */}
        <div className="form-group">
          <label htmlFor="message" className="form-label">
            Your Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your thoughts..."
            className="form-textarea"
            rows={4}
            maxLength={500}
            disabled={submitting}
            required
          />
          <span className="char-count">{message.length}/500</span>
        </div>

        {/* Error Message */}
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="submit-button"
          disabled={submitting || !name.trim() || !message.trim()}
        >
          {submitting ? (
            <>
              <span className="button-spinner"></span>
              Submitting...
            </>
          ) : (
            'Submit Message'
          )}
        </button>
      </form>
    </div>
  )
}

export default CommentForm
