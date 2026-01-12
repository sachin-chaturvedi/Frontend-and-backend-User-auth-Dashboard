import { useEffect, useState } from "react";
import api from "../api/axios";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const token = localStorage.getItem("token");

  // 🔒 Logout
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  // 🔹 Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔹 Add Task
  const addTask = async () => {
    if (!title.trim()) {
      alert("Please enter a task");
      return;
    }

    try {
      await api.post(
        "/tasks",
        { title },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setTitle("");
      fetchTasks();
    } catch (err) {
      alert("Failed to add task");
    }
  };

  // 🔹 Delete Task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchTasks();
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow mx-auto" style={{ maxWidth: "600px" }}>
        <div className="card-body">

          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="mb-0">Dashboard</h3>
            <button className="btn btn-danger btn-sm" onClick={logout}>
              Logout
            </button>
          </div>

          {/* Add Task */}
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter new task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button className="btn btn-primary" onClick={addTask}>
              Add
            </button>
          </div>

          {/* Task List */}
          {tasks.length === 0 && (
            <p className="text-muted text-center">
              No tasks found
            </p>
          )}

          {tasks.map((task) => (
            <div
              key={task._id}
              className="d-flex justify-content-between align-items-center border rounded p-2 mb-2"
            >
              <span>{task.title}</span>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;


