import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    );
  };

  const editTask = (id) => {
    const newText = prompt("Edit Task:");

    if (!newText || newText.trim() === "") return;

    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, text: newText }
          : t
      )
    );
  };

  const completedTasks = tasks.filter(
    (t) => t.completed
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  const filteredTasks = tasks.filter((task) =>
    task.text
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>TaskFlow</h1>

      <p className="subtitle">
        Organize tasks. Track progress. Stay productive.
      </p>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="input-section">
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className="stats">
        <div className="stat-box">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-box">
          <h2>{completedTasks}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-box">
          <h2>{pendingTasks}</h2>
          <p>Pending</p>
        </div>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="no-task">
            No matching tasks found.
          </p>
        ) : (
          filteredTasks.map((t) => (
            <div
              className={`task-card ${
                t.completed
                  ? "completed-card"
                  : ""
              }`}
              key={t.id}
            >
              <span
                className={`task-text ${
                  t.completed
                    ? "completed"
                    : ""
                }`}
              >
                {t.text}
              </span>

              <div className="task-buttons">
                <button
                  onClick={() =>
                    toggleTask(t.id)
                  }
                >
                  {t.completed
                    ? "Undo"
                    : "Complete"}
                </button>

                <button
                  onClick={() =>
                    editTask(t.id)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteTask(t.id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;