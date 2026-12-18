/*
 * Static About page explaining MiniSocial and the React concepts it showcases.
 */
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/About.css";

function About() {
  useEffect(() => {
    document.title = "About — MiniSocial";
  }, []);

  return (
    <section className="card about-card">
      <h1 className="page-title">About MiniSocial</h1>
      <p>
        MiniSocial is a frontend portfolio project built with{" "}
        <strong>React.js</strong>, <strong>Vite</strong>,{" "}
        <strong>React Router v6</strong>, and plain <strong>CSS</strong>. It
        persists posts, users, and theme preferences in{" "}
        <code>localStorage</code> and uses a simulated async fetch to model
        loading and error states.
      </p>

      <h2>React Concepts Demonstrated</h2>
      <ul className="about-list">
        <li>
          Nested layouts, dynamic params, protected routes, and{" "}
          <code>React.lazy</code> code splitting.
        </li>
        <li>
          Global state via Context API (<code>AuthContext</code>,{" "}
          <code>ThemeContext</code>, <code>PostsContext</code>) and{" "}
          <code>useReducer</code>.
        </li>
        <li>
          Custom hooks (<code>useLocalStorage</code>, <code>useDebounce</code>),{" "}
          <code>useRef</code>, <code>useMemo</code>, <code>useCallback</code>,
          and <code>React.memo</code>.
        </li>
        <li>
          <code>createPortal</code> confirmation modals and a class-based{" "}
          <code>ErrorBoundary</code>.
        </li>
      </ul>

      <Link to="/" className="btn btn-primary">Explore the Feed</Link>
    </section>
  );
}

export default About;
