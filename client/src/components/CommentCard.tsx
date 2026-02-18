import { Comment } from '../types/comment'
import './CommentCard.css'

interface CommentCardProps {
  comment: Comment
}

/**
 * CommentCard Component
 * Displays a single guest book comment
 */
function CommentCard({ comment }: CommentCardProps) {
  /**
   * Format the timestamp to a readable format
   */
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    // Less than a minute
    if (diffInSeconds < 60) {
      return 'Just now'
    }

    // Less than an hour
    if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60)
      return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`
    }

    // Less than a day
    if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600)
      return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
    }

    // Less than a week
    if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400)
      return `${days} ${days === 1 ? 'day' : 'days'} ago`
    }

    // Otherwise, show the actual date
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="comment-card">
      <div className="comment-header">
        <div className="comment-avatar">
          {comment.name.charAt(0).toUpperCase()}
        </div>
        <div className="comment-meta">
          <h3 className="comment-name">{comment.name}</h3>
          <span className="comment-date">{formatDate(comment.created_at)}</span>
        </div>
      </div>
      <p className="comment-message">{comment.message}</p>
    </div>
  )
}

export default CommentCard
