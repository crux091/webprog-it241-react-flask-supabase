import { Comment } from '../types/comment'
import CommentCard from './CommentCard'
import './CommentList.css'

interface CommentListProps {
  comments: Comment[]
}

/**
 * CommentList Component
 * Displays a list of guest book comments
 */
function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">💬</div>
        <h3 className="empty-title">No messages yet</h3>
        <p className="empty-text">Be the first to leave a message in our guest book!</p>
      </div>
    )
  }

  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <CommentCard key={comment.id} comment={comment} />
      ))}
    </div>
  )
}

export default CommentList
