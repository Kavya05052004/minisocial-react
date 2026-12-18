/*
 * Protected page (/create) for writing a new post with auto-focused textarea.
 */
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import CreatePost from "../components/CreatePost";
import "../styles/CreatePostPage.css";

function CreatePostPage() {
  const { addPost } = usePosts();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Create Post — MiniSocial";
  }, []);

  const handleAddPost = (text, username) => {
    addPost(text, username);
    // CONCEPT: useNavigate - sends the user back to the Home feed after posting
    navigate("/");
  };

  return (
    <div>
      <div className="create-page-header">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Create a New Post</h1>
        <Link to="/" className="btn btn-secondary btn-sm">Cancel</Link>
      </div>

      <CreatePost onAddPost={handleAddPost} autoFocus={true} />
    </div>
  );
}

export default CreatePostPage;
