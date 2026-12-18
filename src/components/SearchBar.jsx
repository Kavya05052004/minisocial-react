/*
 * Search input and sort selector bar for filtering and ordering the feed.
 * State is lifted up to Home.jsx and passed down via props.
 */
import "../styles/SearchBar.css";

// CONCEPT: Lifting state up - search and sort values live in Home.jsx and flow down via props
function SearchBar({ searchTerm, onSearchChange, sortBy, onSortChange }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <input
          type="search"
          className="form-input"
          placeholder="Search posts by text or username..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          aria-label="Search posts"
        />
      </div>

      <div className="sort-select-wrap">
        <select
          className="form-select"
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          aria-label="Sort posts"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="most-liked">Most liked</option>
        </select>
      </div>
    </div>
  );
}

export default SearchBar;
