/*
 * Shared page layout using React Router's <Outlet /> so Navbar, Footer,
 * and Toast notifications wrap every route.
 */
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Toast from "../components/Toast";

function MainLayout() {
  const { toast, clearToast } = usePosts();
  const { pathname } = useLocation();

  // Scroll back to top whenever the active route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        {/* CONCEPT: Nested routes render child pages inside <Outlet /> */}
        <Outlet />
      </main>
      <Footer />
      <Toast toast={toast} onClose={clearToast} />
    </div>
  );
}

export default MainLayout;
