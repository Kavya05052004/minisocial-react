/*
 * Collapsible comment list and controlled comment input for a post.
 */
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";
import Avatar from "./Avatar";
import "../styles/CommentSection.css";

function CommentSection({
  postId,
  comments,
  currentUser,
  onAddComment,
  onDeleteComment,
  defaultOpen = false,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [commentText, setCommentText] = useState("");
  const [error, setError] = useState("");

  // CONCEPT: useRef - focuses the comment input automatically when comments open
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleAddComment = (event) => {
    event.preventDefault();
    const trimmed = commentText.trim();

    if (!currentUser) {
      setError("Please log in to comment.");
      return;
    }

    if (!trimmed) {
      setError("Comment cannot be empty.");
      inputRef.current?.focus();
      return;
    }

    onAddComment(postId, trimmed, currentUser.username);
    setCommentText("");
    setError("");
  };

  return (
    <div className="comment-section">
      <button
        type="button"
        className="comment-toggle-btn"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        💬 {isOpen ? "Hide" : "Show"} comments ({comments.length})
      </button>

      {isOpen && (
        <div className="comment-body">
          <form className="comment-form" onSubmit={handleAddComment}>
            <input
              ref={inputRef}
              type="text"
              className="form-input"
              placeholder={currentUser ? "Write a comment..." : "Log in to comment..."}
              value={commentText}
              onChange={(e) => {
                setCommentText(e.target.value);
                if (error) setError("");
              }}
              disabled={!currentUser}
            />
            <button type="submit" className="btn btn-secondary" disabled={!currentUser}>
              Add
            </button>
          </form>

          {error && <p className="form-error" style={{ marginBottom: "8px" }}>{error}</p>}

          {comments.length === 0 ? (
            <p style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
              No comments yet. Be the first to reply!
            </p>
          ) : (
            <ul className="comment-list">
              {/* CONCEPT: List rendering with .map() and unique key */}
              {comments.map((comment) => (
                <li key={comment.id} className="comment-item">
                  <Avatar name={comment.username} size="sm" />
                  <div className="comment-content">
                    <div className="comment-meta">
                      <Link
                        to={`/profile/${encodeURIComponent(comment.username)}`}
                        className="comment-author"
                      >
                        {comment.username}
                      </Link>
                      {comment.createdAt && (
                        <span className="comment-time">{formatDate(comment.createdAt)}</span>
                      )}
                    </div>
                    <p className="comment-text">{comment.text}</p>
                  </div>

                  {currentUser && currentUser.username === comment.username && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDeleteComment(postId, comment.id)}
                    >
                      Delete
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default CommentSection;
