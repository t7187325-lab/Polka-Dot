import { useEffect, useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import BackToHomeButton from "../components/BackToHomeButton";
import '../styles/Todos.css';

function Todos() {
  const [todos, setTodos] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [filterCompleted, setFilterCompleted] = useState("all");
  const [sortBy, setSortBy] = useState("id");
  const [newTitle, setNewTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); // state for error messages

  // const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const { user: currentUser } = useContext(UserContext);

  // Load user's todos
  useEffect(() => {
    if (!currentUser?.id) return;

    fetch(`http://localhost:3000/todos?userId=${currentUser.id}`)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => setErrorMessage("Error loading tasks from server!"));
  }, []);

  // Add new todo
  const addTodo = () => {
    if (!newTitle.trim() || !currentUser) return;

    const newTodo = { title: newTitle, userId: currentUser.id, completed: false };

    fetch("http://localhost:3000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo)
    })
      .then(res => res.json())
      .then(data => {
        setTodos(prev => [...prev, data]);
        setNewTitle("");
        setErrorMessage(""); // Reset previous messages
      })
      .catch(err => setErrorMessage("Error adding task!"));
  };

  // Delete todo
  const deleteTodo = (id) => {
    fetch(`http://localhost:3000/todos/${id}`, { method: "DELETE" })
      .then(res => {
        if (!res.ok) throw new Error("Failed to delete todo");
        setTodos(prev => prev.filter(t => t.id !== id));
        setErrorMessage("");
      })
      .catch(err => setErrorMessage("Error deleting task!"));
  };

  // Update todo content
  const updateTodoTitle = (id) => {
    if (!editTitle.trim()) return;

    fetch(`http://localhost:3000/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle })
    })
      .then(res => res.json())
      .then(() => {
        setTodos(prev =>
          prev.map(t => (t.id === id ? { ...t, title: editTitle } : t))
        );
        setEditId(null);
        setEditTitle("");
        setErrorMessage("");
      })
      .catch(err => setErrorMessage("Error updating task!"));
  };

  // Toggle completed
  const toggleCompleted = (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const updatedCompleted = !todo.completed;

    fetch(`http://localhost:3000/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: updatedCompleted })
    })
      .then(res => res.json())
      .then(() => {
        setTodos(prev =>
          prev.map(t => (t.id === id ? { ...t, completed: updatedCompleted } : t))
        );
        setErrorMessage("");
      })
      .catch(err => setErrorMessage("Error updating task status!"));
  };

  // Filter and sort
  const getFilteredTodos = () => {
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
        return Number(a.id) - Number(b.id);
      });
  };


  return (
    <div className="todos-container">
      <div className="todos-header">
        <h2>Todos</h2>
      </div>
      
      <div className="back-button-container">
        <BackToHomeButton />
      </div>

      {/* Display error messages */}
      {errorMessage && <div className="error-message">{errorMessage}</div>}

      {/* Add section */}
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

      {/* Filter and sort */}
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
            <select onChange={(e) => setFilterCompleted(e.target.value)}>
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="notCompleted">Not Completed</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Sort by</label>
            <select onChange={(e) => setSortBy(e.target.value)}>
              <option value="id">ID</option>
              <option value="title">Title</option>
              <option value="completed">Status</option>
            </select>
          </div>
        </div>
      </div>

      <div className="todos-list">
        {getFilteredTodos().length > 0 ? (
          getFilteredTodos().map((todo, index) => (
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
  );
}

export default Todos;
