/*
 * PostsContext manages posts with useReducer, loads initial data via our
 * fake async API, saves changes to localStorage, and handles toast alerts.
 */
import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
  useCallback,
} from "react";
import { postsReducer, POST_ACTIONS } from "../reducers/postsReducer";
import { fetchPostsFakeApi, POSTS_STORAGE_KEY } from "../services/fakeApi";

const PostsContext = createContext(null);

export function PostsProvider({ children }) {
  // CONCEPT: useReducer - manages posts state with dispatched actions
  const [posts, dispatch] = useReducer(postsReducer, []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "info") => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const loadPosts = useCallback(() => {
    let cancelled = false;

    fetchPostsFakeApi()
      .then((data) => {
        if (!cancelled) {
          dispatch({ type: POST_ACTIONS.SET_POSTS, payload: data });
          setError(null);
          setHasLoaded(true);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // CONCEPT: useEffect - fetches initial posts once when the app mounts
  useEffect(() => loadPosts(), [loadPosts]);

  // CONCEPT: useEffect - saves posts to localStorage whenever posts change
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    }
  }, [posts, hasLoaded]);

  // CONCEPT: useCallback - keeps handler references stable across renders
  const addPost = useCallback(
    (text, username) => {
      dispatch({ type: POST_ACTIONS.ADD_POST, payload: { text, username } });
      showToast("Post published!", "success");
    },
    [showToast]
  );

  const deletePost = useCallback(
    (postId) => {
      dispatch({ type: POST_ACTIONS.DELETE_POST, payload: { postId } });
      showToast("Post deleted", "info");
    },
    [showToast]
  );

  const editPost = useCallback(
    (postId, text) => {
      dispatch({ type: POST_ACTIONS.EDIT_POST, payload: { postId, text } });
      showToast("Post updated!", "success");
    },
    [showToast]
  );

  const toggleLike = useCallback((postId, username) => {
    dispatch({ type: POST_ACTIONS.TOGGLE_LIKE, payload: { postId, username } });
  }, []);

  const addComment = useCallback(
    (postId, text, username) => {
      dispatch({ type: POST_ACTIONS.ADD_COMMENT, payload: { postId, text, username } });
      showToast("Comment added", "success");
    },
    [showToast]
  );

  const deleteComment = useCallback(
    (postId, commentId) => {
      dispatch({ type: POST_ACTIONS.DELETE_COMMENT, payload: { postId, commentId } });
      showToast("Comment deleted", "info");
    },
    [showToast]
  );

  return (
    <PostsContext.Provider
      value={{
        posts,
        loading,
        error,
        toast,
        showToast,
        clearToast,
        reloadPosts: loadPosts,
        addPost,
        deletePost,
        editPost,
        toggleLike,
        addComment,
        deleteComment,
      }}
    >
      {children}
    </PostsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePosts() {
  return useContext(PostsContext);
}
