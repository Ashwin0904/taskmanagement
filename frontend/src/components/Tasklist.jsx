import { useEffect, useState } from "react";
import "./Tasklist.css";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch tasks from backend
  const fetchTasks = () => {
    fetch("http://localhost:3333/tasks", {
      headers: {
        Authorization: token || "",
      },
    })
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Mark task as completed
  const completeTask = (id) => {
    fetch(`http://localhost:3333/tasks/${id}`, {
      method: "PUT",
      headers: {
        Authorization: token || "",
      },
    }).then(() => fetchTasks()); // Refresh task list
  };

  // Delete task
  const deleteTask = (id) => {
    fetch(`http://localhost:3333/tasks/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: token || "",
      },
    }).then(() => fetchTasks()); // Refresh task list
  };

  return (
    <div className="tasklist-container">
      <h2 className="tasklist-title">Task List</h2>

      <div className="tasklist-grid">
        {tasks.length === 0 ? (
          <p className="empty-text">No tasks available</p>
        ) : (
          tasks.map((task) => (
            <div className="task-card" key={task._id}>
              {/* Top Row */}
              <div className="task-top">
                <span className={`status ${task.status.toLowerCase()}`}>
                  {task.status}
                </span>
                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
              </div>

              {/* Title */}
              <h3 className="task-title">{task.title}</h3>

              {/* Description */}
              <p className="task-desc">{task.description}</p>

              {/* Actions */}
              <div className="task-actions">
                {task.status !== "Completed" && (
                  <button
                    className="btn complete"
                    onClick={() => completeTask(task._id)}
                  >
                    ✔ Complete
                  </button>
                )}
                <button
                  className="btn delete"
                  onClick={() => deleteTask(task._id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
