/*
 * Profile page for /profile (logged-in user) and /profile/:username (public).
 * Shows user avatar, bio, post count, total likes received, and their posts.
 */
import { useState, useMemo, useCallback, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";
import Avatar from "../components/Avatar";
import PostCard from "../components/PostCard";
import ConfirmModal from "../components/ConfirmModal";
import Spinner from "../components/Spinner";
import "../styles/Profile.css";

function Profile() {
  // CONCEPT: useParams - reads the dynamic :username segment from the URL
  const { username: routeUsername } = useParams();
  const { user, users } = useAuth();
  const {
    posts, loading, deletePost, editPost, toggleLike, addComment, deleteComment, showToast,
  } = usePosts();

  const [postToDelete, setPostToDelete] = useState(null);
  const targetUsername = routeUsername
    ? decodeURIComponent(routeUsername)
    : user?.username || "";

  useEffect(() => {
    document.title = targetUsername ? `${targetUsername} — MiniSocial` : "Profile — MiniSocial";
  }, [targetUsername]);

  const profileInfo = users.find(
    (u) => u.username.toLowerCase() === targetUsername.toLowerCase()
  );

  // CONCEPT: useMemo - calculates the user's posts and total likes only when needed
  const { userPosts, totalLikes } = useMemo(() => {
    const filtered = posts.filter(
      (p) => p.username.toLowerCase() === targetUsername.toLowerCase()
    );
    const likesCount = filtered.reduce((sum, p) => sum + p.likes, 0);
    return { userPosts: filtered, totalLikes: likesCount };
  }, [posts, targetUsername]);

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

  const handleDeletePost = useCallback(() => {
    if (postToDelete) {
      deletePost(postToDelete.id);
      setPostToDelete(null);
    }
  }, [postToDelete, deletePost]);

  if (loading) return <Spinner label="Loading profile..." />;

  return (
    <div>
      <section className="card profile-header">
        <Avatar name={targetUsername || "User"} size="lg" />
        <div className="profile-info">
          <h1 className="profile-username">{targetUsername}</h1>
          <p className="profile-bio">{profileInfo?.bio || "Member of MiniSocial."}</p>

          <div className="profile-stats">
            <div className="profile-stat">
              <span className="profile-stat-value">{userPosts.length}</span>
              <span className="profile-stat-label">Posts</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-value">{totalLikes}</span>
              <span className="profile-stat-label">Likes received</span>
            </div>
          </div>
        </div>
      </section>

      <h2 className="profile-section-title">Posts by {targetUsername}</h2>

      {userPosts.length === 0 ? (
        <div className="card empty-state">
          <h3>No posts yet</h3>
          <p>{targetUsername} hasn&apos;t published any posts yet.</p>
        </div>
      ) : (
        userPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={user}
            onLike={handleLike}
            onEdit={editPost}
            onRequestDelete={setPostToDelete}
            onAddComment={addComment}
            onDeleteComment={deleteComment}
          />
        ))
      )}

      <ConfirmModal
        isOpen={Boolean(postToDelete)}
        title="Delete Post"
        confirmLabel="Delete"
        onConfirm={handleDeletePost}
        onCancel={() => setPostToDelete(null)}
      >
        <p>Are you sure you want to delete this post? This action cannot be undone.</p>
      </ConfirmModal>
    </div>
  );
}

export default Profile;
