/*
 * Reusable circular Avatar component displaying user initials and a
 * deterministic background color.
 */
import { getInitials, getAvatarColor } from "../utils/getInitials";
import "../styles/Avatar.css";

// CONCEPT: Props & defaults - destructures props with default values for reuse anywhere
function Avatar({ name = "Guest", size = "md" }) {
  const initials = getInitials(name);
  const bgColor = getAvatarColor(name);

  return (
    <span
      className={`avatar avatar-${size}`}
      style={{ backgroundColor: bgColor }}
      aria-label={name}
      title={name}
    >
      {initials}
    </span>
  );
}

export default Avatar;
