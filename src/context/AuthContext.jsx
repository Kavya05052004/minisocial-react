/*
 * AuthContext handles fake login, registration, and logout using localStorage.
 */
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const SEED_USERS = [
  { username: "priya_dev", bio: "Building React apps & learning full-stack dev." },
  { username: "arjun_codes", bio: "JavaScript learner sharing daily coding notes." },
  { username: "sneha_ui", bio: "Frontend enthusiast focused on clean CSS & UX." },
];

// CONCEPT: Context API - shares the logged-in user and auth functions globally
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("minisocial_v2_user", null);
  const [users, setUsers] = useLocalStorage("minisocial_v2_users", SEED_USERS);

  const login = (rawUsername) => {
    const cleanName = rawUsername.trim();
    const existing = users.find(
      (u) => u.username.toLowerCase() === cleanName.toLowerCase()
    );
    if (existing) {
      setUser(existing);
      return existing;
    }
    const newUser = { username: cleanName, bio: "New member of MiniSocial." };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    return newUser;
  };

  const register = ({ username, bio }) => {
    const cleanName = username.trim();
    const taken = users.some(
      (u) => u.username.toLowerCase() === cleanName.toLowerCase()
    );
    if (taken) {
      return { success: false, error: "That username is already taken." };
    }
    const newUser = {
      username: cleanName,
      bio: bio.trim() || "Member of MiniSocial.",
    };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, users, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// CONCEPT: useContext - reads auth state without passing props down every level
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext);
}
