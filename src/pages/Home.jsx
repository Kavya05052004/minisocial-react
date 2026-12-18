/*
 * Home feed page: welcome hero (logged-out) or quick-post box (logged-in),
 * debounced search + sorting, loading/error states, and delete modal.
 */
import { useState, useMemo, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";
import { useDebounce } from "../hooks/useDebounce";
import CreatePost from "../components/CreatePost";
import SearchBar from "../components/SearchBar";
import PostCard from "../components/PostCard";
import ConfirmModal from "../components/ConfirmModal";
import Spinner from "../components/Spinner";
import "../styles/Home.css";

function Home() {
  const { user } = useAuth();
  const {
    posts, loading, error, reloadPosts,
    addPost, deletePost, editPost, toggleLike, addComment, deleteComment, showToast,
  } = usePosts();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [postToDelete, setPostToDelete] = useState(null);
  const isLoggedIn = Boolean(user);

  // CONCEPT: useDebounce - delays filtering until user stops typing for 300ms
  const debouncedSearch = useDebounce(searchTerm, 300);

  // CONCEPT: useEffect - sets the browser tab title for the Home page
  useEffect(() => {
    document.title = "Home — MiniSocial";
  }, []);

  // CONCEPT: useMemo - filters and sorts posts only when posts, search, or sort changes
  const filteredPosts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    const matched = query
      ? posts.filter(
          (p) =>
            p.text.toLowerCase().includes(query) ||
            p.username.toLowerCase().includes(query)
        )
      : [...posts];

    return matched.sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "most-liked") return b.likes - a.likes;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [posts, debouncedSearch, sortBy]);

  // CONCEPT: useCallback - keeps handlers stable for React.memo(PostCard)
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

  return (
    <div>
      {isLoggedIn ? (
        <CreatePost onAddPost={addPost} />
      ) : (
        <section className="card welcome-hero">
          <h1>Welcome to MiniSocial</h1>
          <p>
            Read developer updates from the community, or sign in to share your
            own posts, likes, and comments.
          </p>
          <div className="welcome-hero-actions">
            <Link to="/login" className="btn btn-primary">Log In</Link>
            <Link to="/register" className="btn btn-secondary">Create Account</Link>
          </div>
        </section>
      )}

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading ? (
        <Spinner label="Loading feed..." />
      ) : error ? (
        <div className="card home-error-card">
          <p>{error}</p>
          <button type="button" className="btn btn-primary" onClick={reloadPosts}>
            Retry
          </button>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="card empty-state">
          <h3>{posts.length === 0 ? "No posts yet" : "No posts found"}</h3>
          <p>
            {posts.length === 0
              ? "Be the first to share an update!"
              : "Try searching with a different keyword or username."}
          </p>
        </div>
      ) : (
        filteredPosts.map((post) => (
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

export default Home;
