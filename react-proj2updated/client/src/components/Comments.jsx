import { useEffect, useState } from "react";
import '../styles/Comments.css';

function Comments({ postId, currentUser, users, fetchData }) {
  const [comments, setComments] = useState([]);
  const [newCommentBody, setNewCommentBody] = useState("");
  const [editCommentId, setEditCommentId] = useState(null);
  const [editCommentBody, setEditCommentBody] = useState("");

  useEffect(() => {
    const loadComments = async () => {
      const data = await fetchData("get",`http://localhost:3000/comments?postId=${postId}`);

      if (data) {
        const withNames = data.map(c => {
          const user = users.find(u => u.id === c.userId);
          return { ...c, userName: user?.name || "Unknown" };
        });
        setComments(withNames);
      }
    };

    loadComments();
  }, [postId]);

  const addComment = async () => {
    if (!newCommentBody.trim()) return;

    const newComment = {
      body: newCommentBody,
      postId,
      userId: currentUser.id
    };

    const data = await fetchData(
      "post",
      "http://localhost:3000/comments",
      newComment
    );

    if (data) {
      setComments(prev => [
        ...prev,
        { ...data, userName: currentUser.name }
      ]);
      setNewCommentBody("");
    }
  };

  const modifyComment = async (id, userId, body = null, del = false) => {
    if (currentUser.id !== userId) return;

    if (del) {
      await fetchData(
        "delete",
        `http://localhost:3000/comments/${id}`
      );
      setComments(prev => prev.filter(c => c.id !== id));
    } else {
      await fetchData(
        "patch",
        `http://localhost:3000/comments/${id}`,
        { body }
      );
      setComments(prev =>
        prev.map(c => (c.id === id ? { ...c, body } : c))
      );
      setEditCommentId(null);
    }
  };

  return (
    <div className="comments-container">
      <div className="comments-header">
        <h4>Comments</h4>
      </div>

      <div className="comments-list">
        {comments.length > 0 ? (
          comments.map(c => (
            <div key={c.id} className="comment-item">
              {editCommentId === c.id ? (
                <div className="edit-form">
                  <input
                    value={editCommentBody}
                    onChange={e => setEditCommentBody(e.target.value)}
                    placeholder="Edit your comment..."
                  />
                  <div className="comment-actions">
                    <button
                      className="save-btn"
                      onClick={() =>
                        modifyComment(c.id, c.userId, editCommentBody)
                      }
                    >
                      Save
                    </button>
                    <button
                      className="btn-secondary"
                      onClick={() => setEditCommentId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="comment-content">
                    <span className="comment-author">{c.email}</span>
                    <span className="comment-body">{c.body}</span>
                  </div>
                  
                  {c.userId === currentUser.id && (
                    <div className="comment-actions">
                      <button
                        className="edit-btn"
                        onClick={() => {
                          setEditCommentId(c.id);
                          setEditCommentBody(c.body);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          modifyComment(c.id, c.userId, null, true)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))
        ) : (
          <div className="empty-comments">
            No comments yet. Be the first to comment!
          </div>
        )}
      </div>

      <div className="add-comment-section">
        <div className="add-comment-form">
          <input
            placeholder="Write a comment..."
            value={newCommentBody}
            onChange={e => setNewCommentBody(e.target.value)}
          />
          <button onClick={addComment}>Add Comment</button>
        </div>
      </div>
    </div>
  );
}

export default Comments;
