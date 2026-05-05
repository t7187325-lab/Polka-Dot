import { useState, useContext } from "react";
import { UserContext } from "../UserContext";
import useResource from "../useResource";
import BackToHomeButton from "../components/BackToHomeButton";
import '../styles/Todos.css';

function Todos() {
  const { user: currentUser } = useContext(UserContext);

  const [filterText, setFilterText] = useState("");
  const [filterCompleted, setFilterCompleted] = useState("all");
  const [sortBy, setSortBy] = useState("id");
  const [newTitle, setNewTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const { data: todos, add, update, remove, error: errorMessage } = useResource({
    resource: "todos",
    filterByUserId: false,
    initialFilter: todo =>
      String(todo.userId) === String(currentUser.id)
  });

  const addTodo = async () => {
    if (!newTitle.trim() || !currentUser) return;
    await add({
      title: newTitle,
      userId: currentUser.id,
      completed: false
    });
    setNewTitle("");
  };

  const deleteTodo = async (id) => {
    await remove(id);
  };

  const updateTodoTitle = async (id) => {
    if (!editTitle.trim()) return;
    await update(id, { title: editTitle });
    setEditId(null);
    setEditTitle("");
  };

  const toggleCompleted = async (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    await update(id, { completed: !todo.completed });
  };

  const getFilteredTodos = () => {
    if (!todos) return [];
    return todos
      .filter(todo => {
        if (filterCompleted === "completed") return todo.completed;
        if (filterCompleted === "notCompleted") return !todo.completed;
        return true;
      })
      .filter(todo =>
        todo.title.toLowerCase().includes(filterText.toLowerCase()) ||
        todo.id.toString().includes(filterText)
      )
      .sort((a, b) => {
        if (sortBy === "title") return a.title.localeCompare(b.title);
        if (sortBy === "completed") return a.completed - b.completed;

        // return Number(a.id) - Number(b.id);
        return (a.id - b.id);
      });
  };

  return (
    <>
      <div className="back-button-container"><BackToHomeButton /></div>
      <div className="todos-container">
        <div className="todos-header"><h2>Todos</h2></div>

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <div className="add-todo-section">
          <div className="add-todo-form">
            <input
              type="text"
              placeholder="New todo title"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
            />
            <button onClick={addTodo}>Add</button>
          </div>
        </div>

        <div className="filters-section">
          <div className="filters-grid">
            <div className="filter-group">
              <label className="filter-label">Search</label>
              <input
                type="text"
                placeholder="Search by id or title"
                value={filterText}
                onChange={e => setFilterText(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <label className="filter-label">Status</label>
              <select value={filterCompleted} onChange={(e) => setFilterCompleted(e.target.value)}>
                <option value="all">All</option>
                <option value="completed">Completed</option>
                <option value="notCompleted">Not Completed</option>
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">Sort by</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="id">ID</option>
                <option value="title">Title</option>
                <option value="completed">Status</option>
              </select>
            </div>
          </div>
        </div>

        <div className="todos-list">
          {getFilteredTodos().length > 0 ? (
            getFilteredTodos().map((todo) => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => toggleCompleted(todo.id)}
                />
                <span className="todo-id">{todo.id}</span>

                {editId === todo.id ? (
                  <div className="todo-content">
                    <input
                      type="text"
                      className="edit-input"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="todo-content">
                    <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>
                      {todo.title}
                    </span>
                  </div>
                )}

                <div className="todo-actions">
                  {editId === todo.id ? (
                    <>
                      <button className="save-btn" onClick={() => updateTodoTitle(todo.id)}>Save</button>
                      <button className="cancel-btn" onClick={() => setEditId(null)}>Cancel</button>
                    </>
                  ) : (
                    <button className="edit-btn" onClick={() => {
                      setEditId(todo.id);
                      setEditTitle(todo.title);
                    }}>Edit</button>
                  )}
                  <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <h3>No tasks found</h3>
              <p>Try searching for something else or add a new task</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Todos;