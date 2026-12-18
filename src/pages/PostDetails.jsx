/*
 * Single post details page (/post/:id) with expanded comments and delete modal.
 */
import { useState, useEffect, useCallback } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";
import PostCard from "../components/PostCard";
import ConfirmModal from "../components/ConfirmModal";
import Spinner from "../components/Spinner";
import "../styles/PostDetails.css";

function PostDetails() {
  // CONCEPT: useParams - reads the :id parameter from /post/:id
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    posts, loading, deletePost, editPost, toggleLike, addComment, deleteComment, showToast,
  } = usePosts();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const post = posts.find((item) => String(item.id) === id);

  useEffect(() => {
    document.title = post
      ? `${post.username}'s Post — MiniSocial`
      : "Post Not Found — MiniSocial";
  }, [post]);

  const handleLike = useCallback(
    (postId) => {
      if (!user) {
        showToast("Please log in to like posts.", "info");
        return;
      }
      toggleLike(postId, user.username);
    },
    [user, toggleLike, showToast]
  );

  const handleDeletePost = () => {
    if (post) {
      deletePost(post.id);
      setShowDeleteModal(false);
      navigate("/", { replace: true });
    }
  };

  if (loading) return <Spinner label="Loading post..." />;

  if (!post) {
    return (
      <div className="card empty-state">
        <h3>Post not found</h3>
        <p style={{ marginBottom: "16px" }}>
          This post may have been deleted or the link is invalid.
        </p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" className="post-details-back">← Back to feed</Link>

      <PostCard
        post={post}
        currentUser={user}
        onLike={handleLike}
        onEdit={editPost}
        onRequestDelete={() => setShowDeleteModal(true)}
        onAddComment={addComment}
        onDeleteComment={deleteComment}
        showAllComments={true}
      />

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Post"
        confirmLabel="Delete"
        onConfirm={handleDeletePost}
        onCancel={() => setShowDeleteModal(false)}
      >
        <p>Are you sure you want to delete this post? You will return to the home feed.</p>
      </ConfirmModal>
    </div>
  );
}

export default PostDetails;
