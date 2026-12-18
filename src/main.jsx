/*
 * Application entry point: mounts React in StrictMode, loads global styles,
 * and configures BrowserRouter and top-level Context providers.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { PostsProvider } from "./context/PostsContext";
import ErrorBoundary from "./components/ErrorBoundary";
import App from "./App.jsx";
import "./styles/variables.css";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  // CONCEPT: React.StrictMode highlights potential side-effect issues during development
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            <PostsProvider>
              <App />
            </PostsProvider>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
