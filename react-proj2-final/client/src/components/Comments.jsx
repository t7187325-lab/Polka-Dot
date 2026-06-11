import { useState, useContext } from "react";
import { UserContext } from "../UserContext";
import useResource from "../useResource";
import '../styles/Comments.css';

function Comments({ postId }) {
  const { user: currentUser } = useContext(UserContext);

  const [newCommentBody, setNewCommentBody] = useState("");
  const [editCommentId, setEditCommentId] = useState(null);
  const [editCommentBody, setEditCommentBody] = useState("");

  const { data: comments, add, update, remove, error } = useResource({
    resource: "comments",
    additionalParams: `&postId=${postId}`,
    filterByUserId: false
  });

  const handleAddComment = async () => {
    if (!newCommentBody.trim()) return;
    await add({
      body: newCommentBody,
      postId: postId,
      userId: currentUser.id,
      email: currentUser.email
    });
    setNewCommentBody("");
  };

  const handleUpdate = async (id) => {
    if (!editCommentBody.trim()) return;
    await update(id, { body: editCommentBody });
    setEditCommentId(null);
  };

  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="comments-container">
      <div className="comments-header">
        <h4>Comments</h4>
      </div>

      <div className="comments-list">
        {comments && comments.length > 0 ? (
          comments.map(c => (
            <div key={c.id} className="comment-item">
              {editCommentId === c.id ? (
                <div className="edit-form">
                  <input
                    value={editCommentBody}
                    onChange={e => setEditCommentBody(e.target.value)}
                  />
                  <div className="comment-actions">
                    <button className="save-btn" onClick={() => handleUpdate(c.id)}>Save</button>
                    <button className="btn-secondary" onClick={() => setEditCommentId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="comment-content">
                    <span className="comment-author">{c.email}</span>
                    <span className="comment-body">{c.body}</span>
                  </div>

                  {String(c.userId) === String(currentUser?.id) && (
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
                      <button className="delete-btn" onClick={() => remove(c.id)}>
                        Delete
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))
        ) : (
          <div className="empty-comments">No comments yet.</div>
        )}
      </div>

      <div className="add-comment-section">
        <div className="add-comment-form">
          <input
            placeholder="Write a comment..."
            value={newCommentBody}
            onChange={e => setNewCommentBody(e.target.value)}
          />
          <button onClick={handleAddComment}>Add Comment</button>
        </div>
      </div>
    </div>
  );
}

export default Comments;