/*
 * Fake async API using setTimeout to simulate loading posts and seed
 * realistic sample posts on first load under a versioned localStorage key.
 */

export const POSTS_STORAGE_KEY = "minisocial_v2_posts";

const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const SEED_POSTS = [
  {
    id: 2005,
    username: "priya_dev",
    text: "Just deployed my first React app! Setting up Vite and client-side routing felt tricky at first, but seeing it live makes it worth it.",
    likes: 8,
    likedBy: ["arjun_codes", "sneha_ui"],
    comments: [
      {
        id: 3001,
        username: "arjun_codes",
        text: "Congrats Priya! Nothing beats that first live deploy.",
        createdAt: hoursAgo(1.5),
      },
      {
        id: 3002,
        username: "sneha_ui",
        text: "Looks super clean, love the dark mode toggle!",
        createdAt: hoursAgo(1),
      },
    ],
    createdAt: hoursAgo(2),
  },
  {
    id: 2004,
    username: "arjun_codes",
    text: "Finally understood useEffect today. Returning a cleanup function for timers and event listeners fixed two sneaky bugs in my project.",
    likes: 12,
    likedBy: ["priya_dev", "sneha_ui"],
    comments: [
      {
        id: 3003,
        username: "priya_dev",
        text: "Cleanup functions clicked for me when I built a debounced search bar!",
        createdAt: hoursAgo(22),
      },
    ],
    createdAt: hoursAgo(26),
  },
  {
    id: 2003,
    username: "sneha_ui",
    text: "Which is better for state, Context or Redux? For a small portfolio app with auth and theme, Context + useReducer feels way simpler.",
    likes: 15,
    likedBy: ["priya_dev", "arjun_codes"],
    comments: [
      {
        id: 3004,
        username: "arjun_codes",
        text: "Context + useReducer is plenty unless you need complex caching or middleware.",
        createdAt: hoursAgo(44),
      },
      {
        id: 3005,
        username: "priya_dev",
        text: "Agreed! Plus it comes built into React with zero extra bundle size.",
        createdAt: hoursAgo(41),
      },
      {
        id: 3006,
        username: "sneha_ui",
        text: "Good point, keeping dependencies minimal makes it easier to explain too.",
        createdAt: hoursAgo(40),
      },
    ],
    createdAt: hoursAgo(48),
  },
  {
    id: 2002,
    username: "priya_dev",
    text: "CSS custom properties on :root made dark mode take 10 minutes instead of rewriting every stylesheet. Highly recommend!",
    likes: 6,
    likedBy: ["sneha_ui"],
    comments: [
      {
        id: 3007,
        username: "sneha_ui",
        text: "Variables + data-theme on html is my favorite CSS pattern.",
        createdAt: hoursAgo(69),
      },
    ],
    createdAt: hoursAgo(72),
  },
  {
    id: 2001,
    username: "arjun_codes",
    text: "Weekend goal: keep every React component small and focused so I can clearly explain each file during interviews.",
    likes: 5,
    likedBy: ["priya_dev"],
    comments: [],
    createdAt: hoursAgo(96),
  },
];

// Safely clean any stored post object so old or partial data never crashes the UI
function normalizePost(post) {
  return {
    id: post.id || Date.now(),
    username: post.username || "Guest User",
    text: String(post.text || ""),
    likes: Number(post.likes) || 0,
    likedBy: Array.isArray(post.likedBy) ? post.likedBy : [],
    comments: Array.isArray(post.comments)
      ? post.comments.map((c) => ({
          id: c.id || Date.now(),
          username: c.username || post.username || "Guest User",
          text: String(c.text || ""),
          createdAt: c.createdAt || "",
        }))
      : [],
    createdAt: post.createdAt || new Date().toISOString(),
    updatedAt: post.updatedAt || null,
  };
}

// Simulate fetching posts from a backend API with a 400ms loading delay
export function fetchPostsFakeApi() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const raw = localStorage.getItem(POSTS_STORAGE_KEY);
        if (raw === null) {
          localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(SEED_POSTS));
          resolve(SEED_POSTS);
          return;
        }
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
          resolve(SEED_POSTS);
          return;
        }
        resolve(parsed.map(normalizePost));
      } catch {
        reject(new Error("Could not load posts from localStorage."));
      }
    }, 400);
  });
}
