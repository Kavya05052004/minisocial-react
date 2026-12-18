/*
 * Helper functions for user avatar initials and a distinct background color
 * generated from each username.
 */

const AVATAR_COLORS = [
  "#2563eb", // blue
  "#7c3aed", // violet
  "#db2777", // pink
  "#059669", // emerald
  "#d97706", // amber
  "#0891b2", // cyan
  "#dc2626", // red
  "#4f46e5", // indigo
  "#0d9488", // teal
  "#c026d3", // fuchsia
];

// Return up to 2 uppercase initials from a username (splits on spaces or underscores)
export function getInitials(name = "Guest") {
  const parts = String(name).trim().split(/[\s_]+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

// Generate a consistent color from a username so each user gets a distinct avatar color
export function getAvatarColor(name = "Guest") {
  let hash = 7;
  for (let i = 0; i < name.length; i += 1) {
    hash = hash * 31 + name.charCodeAt(i);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}
