# MiniSocial — React.js Portfolio Project

**Live Demo:** [minisocial-react.vercel.app](https://minisocial-react.vercel.app)

A modern, beginner-friendly social media web app built with **React.js**, **Vite**, **React Router v6**, and **plain CSS**. Data is persisted locally in `localStorage` and loaded through a simulated async API (`setTimeout`) to demonstrate realistic loading and error states without a backend.

---

## Features

- **Authentication (Fake Auth)**: Log in with a username (plus quick demo accounts), register a new user, or log out via `AuthContext`.
- **Create, Edit & Delete Posts**: Write posts up to 280 characters with live validation and character counter, edit posts inline, and confirm deletions using a portal modal (`ConfirmModal`).
- **Like / Unlike**: Toggle likes on posts with an animated heart button and per-user like tracking.
- **Comments**: Collapsible comment sections showing commenter avatars, usernames, and timestamps; users can delete only their own comments and posts.
- **Debounced Search & Sorting**: Filter posts by text or username using `useDebounce`, and sort by Newest, Oldest, or Most liked.
- **Profiles & Post Details**: Click any username to view `/profile/:username` (post count and total likes received) or click a post to open `/post/:id`.
- **Dark / Light Mode**: Theme toggle persisted to `localStorage` using CSS variables (`:root` and `[data-theme="dark"]`).
- **Toast Feedback & Responsive UI**: Auto-dismissing action toasts, pure CSS loading spinner, sticky navbar with mobile hamburger menu, and responsive layout down to 375px.

---

## Screenshots


**Home Feed (Light Mode)**

<img width="700" alt="MiniSocial home feed" src="https://github.com/user-attachments/assets/c3fd379d-d68f-42be-a3f8-75708accd04d" />

**Dark Mode**

<img width="700" alt="MiniSocial dark mode" src="https://github.com/user-attachments/assets/7a1fd689-372f-4a99-b0b5-e3644e231971" />

**User Profile Page**

<img width="700" alt="MiniSocial profile page" src="https://github.com/user-attachments/assets/aed4bc71-cd43-4192-856a-67ed02a83a76" />

**Post Details**

<img width="700" alt="MiniSocial post details" src="https://github.com/user-attachments/assets/6571a071-61d7-4d69-9913-844b7acc948b" />
---

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the local URL printed in your terminal (typically `http://localhost:5173`).

4. Optional checks:
   ```bash
   npm run lint
   npm run build
   ```

---

## Folder Structure

```text
src/
├── components/
│   ├── Avatar.jsx
│   ├── CommentSection.jsx
│   ├── ConfirmModal.jsx
│   ├── CreatePost.jsx
│   ├── ErrorBoundary.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   ├── ProtectedRoute.jsx
│   ├── SearchBar.jsx
│   ├── Spinner.jsx
│   └── Toast.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── PostsContext.jsx
│   └── ThemeContext.jsx
├── hooks/
│   ├── useDebounce.js
│   └── useLocalStorage.js
├── layouts/
│   └── MainLayout.jsx
├── pages/
│   ├── About.jsx
│   ├── CreatePostPage.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── NotFound.jsx
│   ├── PostDetails.jsx
│   ├── Profile.jsx
│   └── Register.jsx
├── reducers/
│   └── postsReducer.js
├── services/
│   └── fakeApi.js
├── styles/
│   ├── About.css
│   ├── Avatar.css
│   ├── CommentSection.css
│   ├── ConfirmModal.css
│   ├── CreatePost.css
│   ├── CreatePostPage.css
│   ├── ErrorBoundary.css
│   ├── Footer.css
│   ├── Home.css
│   ├── Login.css
│   ├── Navbar.css
│   ├── NotFound.css
│   ├── PostCard.css
│   ├── PostDetails.css
│   ├── Profile.css
│   ├── Register.css
│   ├── SearchBar.css
│   ├── Spinner.css
│   ├── Toast.css
│   ├── global.css
│   └── variables.css
├── utils/
│   ├── formatDate.js
│   └── getInitials.js
├── App.jsx
└── main.jsx
```

---

## React Concepts Covered

| Concept | Where it is used (file name) |
| --- | --- |
| Function Components & JSX | `src/components/PostCard.jsx`, `src/pages/Home.jsx` |
| Props, Destructuring & Default Props | `src/components/Avatar.jsx`, `src/components/Spinner.jsx` |
| `props.children` | `src/components/ConfirmModal.jsx`, `src/components/ProtectedRoute.jsx` |
| Fragments (`<>...</>`) | `src/components/PostCard.jsx`, `src/components/CommentSection.jsx`, `src/components/Navbar.jsx` |
| Conditional Rendering (`? :`, `&&`, early return) | `src/pages/Home.jsx`, `src/components/Navbar.jsx`, `src/components/Toast.jsx` |
| Lists & Keys (`.map`, `.filter`, `.sort`) | `src/pages/Home.jsx`, `src/components/CommentSection.jsx`, `src/reducers/postsReducer.js` |
| Controlled Forms & Validation | `src/components/CreatePost.jsx`, `src/pages/Login.jsx`, `src/pages/Register.jsx` |
| Lifting State Up | `src/components/SearchBar.jsx`, `src/pages/Home.jsx` |
| `useState` | `src/components/CreatePost.jsx`, `src/components/PostCard.jsx`, `src/pages/Home.jsx` |
| `useEffect` (side effects, `document.title`, cleanup) | `src/context/PostsContext.jsx`, `src/components/Toast.jsx`, `src/hooks/useDebounce.js`, `src/pages/Home.jsx` |
| `useRef` | `src/components/CreatePost.jsx`, `src/components/CommentSection.jsx` |
| Context API + `useContext` | `src/context/AuthContext.jsx`, `src/context/ThemeContext.jsx`, `src/context/PostsContext.jsx` |
| `useReducer` & Immutable Updates | `src/reducers/postsReducer.js`, `src/context/PostsContext.jsx` |
| `useMemo` | `src/pages/Home.jsx`, `src/pages/Profile.jsx` |
| `useCallback` | `src/context/PostsContext.jsx`, `src/pages/Home.jsx`, `src/pages/Profile.jsx` |
| `React.memo` | `src/components/PostCard.jsx` |
| Custom Hooks (`useLocalStorage`, `useDebounce`) | `src/hooks/useLocalStorage.js`, `src/hooks/useDebounce.js` |
| React Router v6 (`Routes`, `Route`, `Outlet`, `Link`, `NavLink`, `Navigate`, `useParams`, `useNavigate`, `useLocation`) | `src/main.jsx`, `src/App.jsx`, `src/layouts/MainLayout.jsx`, `src/components/ProtectedRoute.jsx`, `src/pages/Profile.jsx`, `src/pages/PostDetails.jsx` |
| Code Splitting (`React.lazy` & `Suspense`) | `src/App.jsx` |
| Portal (`createPortal`) | `src/components/ConfirmModal.jsx` |
| Error Boundary (Class Component) | `src/components/ErrorBoundary.jsx` |
| `React.StrictMode` | `src/main.jsx` |
