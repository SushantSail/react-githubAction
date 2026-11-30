import { useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [taskList, setTaskList] = useState([]);

  function handleAdd() {
    if (query.trim() !== "") {
      setTaskList([...taskList, query]);
      setQuery("");
    }
  }

  function handleDelete(index) {
    const newTaskList = [...taskList];
    newTaskList.splice(index, 1);
    setTaskList(newTaskList);
  }

  function handleReset() {
    setTaskList([]);
  }

  return (
    <main className="todo-app">
      <section className="todo-card">
        <h1 className="todo-heading">To-Do List</h1>
        <div className="todo-controls">
          <input
            className="todo-input"
            type="text"
            placeholder="Add a new task"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            className="todo-button todo-add-button"
            onClick={handleAdd}
          >
            Add
          </button>
          <button
            className="todo-button todo-reset-button"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
        <hr className="todo-divider" />
        {taskList.length === 0 ? (
          <p className="todo-empty">No tasks added yet.</p>
        ) : (
          <ul className="todo-list">
            {taskList.map((task, index) => (
              <li className="todo-item" key={index}>
                <span>{task}</span>
                <button
                  className="todo-button todo-delete-button"
                  aria-label={`Delete ${task}`}
                  onClick={() => handleDelete(index)}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
