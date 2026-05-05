import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { UserContext } from "../context/UserContext";
import Comments from "./Comments";
import BackToHomeButton from "./BackToHomeButton";
import '../styles/Posts.css';

function Posts() {
  const { user: currentUser } = useContext(UserContext);

  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [filterText, setFilterText] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [editPostBody, setEditPostBody] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showComments, setShowComments] = useState(null);
  const [users, setUsers] = useState([]);

  const fetchData = async (method, url, body = null) => {
    try {
      const response = await axios({ method, url, data: body });
      setErrorMessage("");
      return response.data;
    } catch {
      setErrorMessage("Server error!");
      return null;
    }
  };

  const loadPosts = async () => {
    if (!currentUser?.id) return;
    const data = await fetchData(
      "get",
      `http://localhost:3000/posts?userId=${currentUser.id}`
    );
    if (data) setPosts(data);
  };

  useEffect(() => {
    loadPosts();
  }, [currentUser]);

  const addPost = async () => {
    if (!newTitle.trim() || !newPostBody.trim()) {
      setErrorMessage("Title and post body are required fields!");
      return;
    }

    const newPost = {
      title: newTitle,
      body: newPostBody,
      userId: currentUser.id
    };

    const data = await fetchData(
      "post",
      "http://localhost:3000/posts",
      newPost
    );

    if (data) {
      setPosts(prev => [...prev, data]);
      setNewTitle("");
      setNewPostBody("");
    }
  };

  const deletePost = async id => {
    await fetchData("delete", `http://localhost:3000/posts/${id}`);
    setPosts(prev => prev.filter(p => p.id !== id));
    setSelectedPost(null);
  };

  const updatePost = async id => {
    if (!editPostBody.trim()) return;

    await fetchData("patch", `http://localhost:3000/posts/${id}`, { body: editPostBody });
    setPosts(prev => prev.map(p => (p.id === id ? { ...p, body: editPostBody } : p)));
    setEditPostBody("");
  };

  const filteredPosts = posts.filter(
    post =>
      post.title.toLowerCase().includes(filterText.toLowerCase()) ||
      post.id.toString().includes(filterText)
  );

  return (
    <div className="posts-container">
      <div className="posts-header"><h2>Posts</h2></div>

      <div className="back-button-container"><BackToHomeButton /></div>

      {errorMessage && <div className="error-message">{errorMessage}</div>}

      <div className="add-post-section">
        <div className="add-post-form">
          <input
            placeholder="New post title"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
          />
          <textarea
            placeholder="Post body"
            value={newPostBody}
            onChange={e => setNewPostBody(e.target.value)}
          />
          <button onClick={addPost}>Add Post</button>
        </div>
      </div>

      <div className="search-section">
        <input
          className="search-input"
          placeholder="Search"
          value={filterText}
          onChange={e => setFilterText(e.target.value)}
        />
      </div>

      <div className="posts-list">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <div key={post.id} className="post-item">
              <div className="post-header">
                <div className="post-title">
                  <span className="post-id">{post.id}</span>
                  <span className="post-title-text">{post.title}</span>
                </div>
                <button
                  className="select-btn"
                  onClick={() =>
                    setSelectedPost(
                      selectedPost?.id === post.id ? null : post
                    )
                  }
                >
                  {selectedPost?.id === post.id ? 'Hide' : 'Select'}
                </button>
              </div>

              {selectedPost?.id === post.id && (
                <div className="post-details">
                  <div className="post-body">{post.body}</div>

                  <div className="edit-section">
                    <textarea
                      placeholder="Edit post body..."
                      value={editPostBody}
                      onChange={e => setEditPostBody(e.target.value)}
                    />
                  </div>

                  <div className="post-actions">
                    <button className="update-btn" onClick={() => updatePost(post.id)}>
                      Update
                    </button>
                    <button className="delete-btn" onClick={() => deletePost(post.id)}>
                      Delete
                    </button>
                    <button
                      className="comments-btn"
                      onClick={() =>
                        setShowComments(
                          showComments === post.id ? null : post.id)
                      }
                    >
                      {showComments === post.id ? "Hide Comments" : "Show Comments"}
                    </button>
                  </div>

                  {showComments === post.id && (
                    <div className="comments-section">
                      <Comments
                        postId={post.id}
                        currentUser={currentUser}
                        users={users}
                        fetchData={fetchData}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <h3>No posts found</h3>
            <p>Try searching for something else or add a new post</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Posts;
