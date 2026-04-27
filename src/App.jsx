import { useState, useEffect } from "react";
import "./App.css";
import { FaUser, FaTasks, FaEdit, FaTrash, FaPlus } from "react-icons/fa";

function App() {
  const [menu, setMenu] = useState("tasks");

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    name: "",
    title: "",
    description: "",
    status: "Pending",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  // API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.id,
          name: "Employee " + item.id,
          title: item.title,
          description: "Sample task",
          status: item.completed ? "Completed" : "Pending",
        }));
        setTasks(formatted);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      const updated = tasks.map((task) =>
        task.id === editId ? { ...task, ...form } : task
      );
      setTasks(updated);
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), ...form }]);
    }

    setForm({
      name: "",
      title: "",
      description: "",
      status: "Pending",
    });
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleEdit = (task) => {
    setForm(task);
    setEditId(task.id);
    setMenu("tasks"); // switch to form when editing
  };

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Dashboard</h2>

        <button onClick={() => setMenu("details")}>
          <FaUser /> Employee Details
        </button>

        <button onClick={() => setMenu("tasks")}>
          <FaTasks /> Employee Tasks
        </button>
      </div>

      {/* CONTENT */}
      <div className="content">

        {/* 🟢 EMPLOYEE TASK PAGE (ONLY FORM) */}
        {menu === "tasks" && (
          <>
            <h1><FaTasks /> Add Employee Task</h1>

            <input
              placeholder="Search (optional)..."
              onChange={(e) => setSearch(e.target.value)}
            />

            <form onSubmit={handleSubmit}>
              <input name="name" placeholder="Employee Name" value={form.name} onChange={handleChange} required />
              <input name="title" placeholder="Task Title" value={form.title} onChange={handleChange} required />
              <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />

              <select name="status" value={form.status} onChange={handleChange}>
                <option>Pending</option>
                <option>Completed</option>
              </select>

              <button type="submit">
                <FaPlus /> {editId ? "Update Task" : "Add Task"}
              </button>
            </form>
          </>
        )}

        {/* 🔵 EMPLOYEE DETAILS PAGE (ALL TASKS HERE) */}
        {menu === "details" && (
          <>
            <h2><FaUser /> Employee Details</h2>
            <p>Total Employees: {tasks.length}</p>

            {filteredTasks.map((task) => (
              <div key={task.id} className="task">
                <h3>{task.name}</h3>
                <p><b>{task.title}</b></p>
                <p>{task.description}</p>
                <p>Status: {task.status}</p>

                <button className="edit-btn" onClick={() => handleEdit(task)}>
                  <FaEdit /> Edit
                </button>

                <button className="delete-btn" onClick={() => handleDelete(task.id)}>
                  <FaTrash /> Delete
                </button>
              </div>
            ))}
          </>
        )}

      </div>
    </div>
  );
}

export default App;