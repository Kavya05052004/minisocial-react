/*
 * Renders one post card with author info, inline editing, like toggle,
 * delete confirmation trigger, and collapsible comments.
 */
import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";
import Avatar from "./Avatar";
import CommentSection from "./CommentSection";
import "../styles/PostCard.css";

const MAX_LENGTH = 280;

// CONCEPT: React.memo - skips re-rendering this card if its props didn't change
function PostCard({
  post,
  currentUser,
  onLike,
  onEdit,
  onRequestDelete,
  onAddComment,
  onDeleteComment,
  showAllComments = false,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post.text);
  const [editError, setEditError] = useState("");

  const isOwner = currentUser && currentUser.username === post.username;
  const isLiked = currentUser ? post.likedBy.includes(currentUser.username) : false;

  const handleSaveEdit = (event) => {
    event.preventDefault();
    const trimmed = editText.trim();
    if (!trimmed) {
      setEditError("Post text cannot be empty.");
      return;
    }
    onEdit(post.id, trimmed);
    setIsEditing(false);
    setEditError("");
  };

  return (
    <article className="card post-card">
      <div className="post-card-header">
        <div className="post-author-row">
          <Link to={`/profile/${encodeURIComponent(post.username)}`}>
            <Avatar name={post.username} size="md" />
          </Link>
          <div>
            <Link to={`/profile/${encodeURIComponent(post.username)}`} className="post-author-link">
              {post.username}
            </Link>
            <p className="post-timestamp">
              {formatDate(post.createdAt)}
              {post.updatedAt ? " (edited)" : ""}
            </p>
          </div>
        </div>

        {/* CONCEPT: Fragment - groups buttons without adding an extra wrapper element */}
        {isOwner && !isEditing && (
          <>
            <div className="post-owner-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setEditText(post.text);
                  setEditError("");
                  setIsEditing(true);
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => onRequestDelete(post)}
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>

      {isEditing ? (
        <form className="post-edit-form" onSubmit={handleSaveEdit}>
          <textarea
            className="form-textarea"
            rows="3"
            maxLength={MAX_LENGTH}
            value={editText}
            onChange={(e) => {
              setEditText(e.target.value);
              if (editError) setEditError("");
            }}
          />
          {editError && <p className="form-error" style={{ marginTop: "4px" }}>{editError}</p>}
          <div className="post-edit-actions">
            <span className="char-counter" style={{ marginRight: "auto" }}>
              {editText.length}/{MAX_LENGTH}
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              Save
            </button>
          </div>
        </form>
      ) : (
        <Link to={`/post/${post.id}`} className="post-body-link">
          <p className="post-body-text">{post.text}</p>
        </Link>
      )}

      <div className="post-actions-bar">
        <button
          type="button"
          className={`like-btn ${isLiked ? "liked" : ""}`}
          onClick={() => onLike(post.id)}
        >
          <span className="heart-icon" aria-hidden="true">{isLiked ? "♥" : "♡"}</span>
          <span>{isLiked ? "Liked" : "Like"} ({post.likes})</span>
        </button>

        <Link to={`/post/${post.id}`} className="view-post-link">
          View →
        </Link>
      </div>

      <CommentSection
        postId={post.id}
        comments={post.comments}
        currentUser={currentUser}
        onAddComment={onAddComment}
        onDeleteComment={onDeleteComment}
        defaultOpen={showAllComments}
      />
    </article>
  );
}

export default memo(PostCard);
