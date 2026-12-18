/*
 * Reducer that handles all post and comment updates immutably.
 */

export const POST_ACTIONS = {
  SET_POSTS: "SET_POSTS",
  ADD_POST: "ADD_POST",
  DELETE_POST: "DELETE_POST",
  EDIT_POST: "EDIT_POST",
  TOGGLE_LIKE: "TOGGLE_LIKE",
  ADD_COMMENT: "ADD_COMMENT",
  DELETE_COMMENT: "DELETE_COMMENT",
};

// CONCEPT: useReducer - centralizes state transitions in one pure function
export function postsReducer(state, action) {
  switch (action.type) {
    case POST_ACTIONS.SET_POSTS:
      return action.payload;

    case POST_ACTIONS.ADD_POST: {
      const newPost = {
        id: Date.now(),
        username: action.payload.username,
        text: action.payload.text,
        likes: 0,
        likedBy: [],
        comments: [],
        createdAt: new Date().toISOString(),
      };
      // CONCEPT: Immutable update - spread operator adds new post without mutating state
      return [newPost, ...state];
    }

    case POST_ACTIONS.DELETE_POST:
      // CONCEPT: Array filter - returns a new array without the deleted post
      return state.filter((post) => post.id !== action.payload.postId);

    case POST_ACTIONS.EDIT_POST:
      return state.map((post) =>
        post.id === action.payload.postId
          ? { ...post, text: action.payload.text, updatedAt: new Date().toISOString() }
          : post
      );

    case POST_ACTIONS.TOGGLE_LIKE: {
      const { postId, username } = action.payload;
      return state.map((post) => {
        if (post.id !== postId) return post;

        const alreadyLiked = post.likedBy.includes(username);
        const likedBy = alreadyLiked
          ? post.likedBy.filter((name) => name !== username)
          : [...post.likedBy, username];

        return {
          ...post,
          likedBy,
          likes: alreadyLiked ? Math.max(0, post.likes - 1) : post.likes + 1,
        };
      });
    }

    case POST_ACTIONS.ADD_COMMENT: {
      const newComment = {
        id: Date.now(),
        username: action.payload.username,
        text: action.payload.text,
        createdAt: new Date().toISOString(),
      };
      return state.map((post) =>
        post.id === action.payload.postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      );
    }

    case POST_ACTIONS.DELETE_COMMENT:
      return state.map((post) =>
        post.id === action.payload.postId
          ? {
              ...post,
              comments: post.comments.filter((c) => c.id !== action.payload.commentId),
            }
          : post
      );

    default:
      return state;
  }
}
