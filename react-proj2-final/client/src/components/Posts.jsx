import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useResource from "../useResource";
import { UserContext } from "../UserContext";
import Comments from "./Comments";
import BackToHomeButton from "./BackToHomeButton";
import '../styles/Posts.css';

function Posts() {
  const { user: currentUser } = useContext(UserContext);
  const { userId, postId } = useParams();
  const navigate = useNavigate();
  const [selectedPost, setSelectedPost] = useState(null);
  const [filterText, setFilterText] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [editPostBody, setEditPostBody] = useState("");
  const [showComments, setShowComments] = useState(null);
  const [showAllPosts, setShowAllPosts] = useState(true);

  const { data: allPosts, add, update, remove, error } = useResource({
    resource: "posts",
    additionalParams: "",
    filterByUserId: false
  });


  useEffect(() => {
    if (postId && allPosts.length > 0) {
      const post = allPosts.find(p => p.id === Number(postId));
      if (post) {
        setSelectedPost(post);
        if (window.location.pathname.includes('/comments')) {
          setShowComments(post.id);
        }
      }
    }
  }, [postId, allPosts]);

  const userPosts = allPosts.filter(p => String(p.userId) === String(currentUser?.id));
  const postsToShow = showAllPosts ? allPosts : userPosts;

  const filteredPosts = postsToShow.filter(
    post =>
      post.title.toLowerCase().includes(filterText.toLowerCase()) ||
      post.id.toString().includes(filterText)
  );

  const addPost = async () => {
    if (!newTitle.trim() || !newPostBody.trim()) return;
    await add({
      title: newTitle,
      body: newPostBody,
      userId: currentUser.id
    });
    setNewTitle("");
    setNewPostBody("");
  };

  const deletePost = async (id) => {
    await remove(id);
    if (selectedPost?.id === id) setSelectedPost(null);
  };

  const saveUpdate = async (id) => {
    if (!editPostBody.trim()) return;
    await update(id, { body: editPostBody });
    setEditPostBody("");
  };

  return (
    <>
      <div className="back-button-container"><BackToHomeButton /></div>
      <div className="posts-container">
        <div className="posts-header">
          <h2>{showAllPosts ? "All Posts" : "My Posts"}</h2>
          <button className="toggle-btn" onClick={() => setShowAllPosts(!showAllPosts)}>
            {showAllPosts ? "Show My Posts Only" : "Show All Posts"}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="add-post-section">
          <div className="add-post-form">
            <input placeholder="New post title" value={newTitle} onChange={e => setNewTitle(e.target.value)} />
            <textarea placeholder="Post body" value={newPostBody} onChange={e => setNewPostBody(e.target.value)} />
            <button onClick={addPost}>Add Post</button>
          </div>
        </div>

        <div className="search-section">
          <input className="search-input" placeholder="Type post ID or title to search" value={filterText} onChange={e => setFilterText(e.target.value)} />
        </div>

        <div className="posts-list">
          {filteredPosts.map(post => (
            <div key={post.id} className="post-item">
              <div className="post-header">
                <div className="post-title">
                  <span className="post-id">{post.id}</span>
                  <span className="post-title-text">{post.title}</span>
                </div>
                <button className="select-btn" onClick={() => {
                  if (selectedPost?.id === post.id) {
                    setSelectedPost(null);
                    navigate(`/users/${currentUser.id}/posts`);
                  } else {
                    setSelectedPost(post);
                    navigate(`/users/${currentUser.id}/posts/${post.id}`);
                  }
                }}>
                  {selectedPost?.id === post.id ? 'Hide' : 'Select'}
                </button>
              </div>

              {selectedPost?.id === post.id && (
                <div className="post-details">
                  <div className="post-body">{post.body}</div>

                  {String(post.userId) === String(currentUser?.id) ? (
                    <>
                      <div className="edit-section">
                        <textarea
                          placeholder="Edit post body..."
                          value={editPostBody}
                          onChange={e => setEditPostBody(e.target.value)}
                        />
                      </div>
                      <div className="post-actions">
                        <button className="update-btn" onClick={() => saveUpdate(post.id)}>Update</button>
                        <button className="delete-btn" onClick={() => deletePost(post.id)}>Delete</button>
                      </div>
                    </>
                  ) : (
                    <div className="view-only-mode">
                      <p><em>You can only view this post. Editing is disabled.</em></p>
                    </div>
                  )}

                  <div className="post-actions common-actions">
                    <button className="comments-btn" onClick={() => {
                      if (showComments === post.id) {
                        setShowComments(null);
                        navigate(`/users/${currentUser.id}/posts/${post.id}`);
                      } else {
                        setShowComments(post.id);
                        navigate(`/users/${currentUser.id}/posts/${post.id}/comments`);
                      }
                    }}>
                      {showComments === post.id ? "Hide Comments" : "Show Comments"}
                    </button>
                  </div>

                  {showComments === post.id && (
                    <div className="comments-section">
                      <Comments key={post.id} postId={post.id} />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Posts;