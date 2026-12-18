/*
 * Form for publishing a new post with validation, character limit, and auto-focus.
 */
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";
import "../styles/CreatePost.css";

const MAX_LENGTH = 280;

function CreatePost({ onAddPost, autoFocus = false }) {
  const { user } = useAuth();
  // CONCEPT: useState - stores the controlled textarea text and validation error
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  // CONCEPT: useRef - references the textarea DOM element so we can focus it
  const textareaRef = useRef(null);

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [autoFocus]);

  if (!user) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = text.trim();

    if (!trimmed) {
      setError("Please write something before posting.");
      textareaRef.current?.focus();
      return;
    }

    onAddPost(trimmed, user.username);
    setText("");
    setError("");
  };

  const remaining = MAX_LENGTH - text.length;

  return (
    <section className="card create-post-card">
      <div className="create-post-header">
        <Avatar name={user.username} size="sm" />
        <span>Posting as {user.username}</span>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          ref={textareaRef}
          className="form-textarea"
          rows="3"
          maxLength={MAX_LENGTH}
          placeholder={`What's on your mind, ${user.username}?`}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
        />

        {error && <p className="form-error" style={{ marginTop: "6px" }}>{error}</p>}

        <div className="create-post-footer">
          <span className={`char-counter ${remaining <= 30 ? "limit-near" : ""}`}>
            {text.length}/{MAX_LENGTH}
          </span>
          <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
            Post
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePost;
