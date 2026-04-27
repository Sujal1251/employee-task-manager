import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // STATE
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    name: "",
    title: "",
    description: "",
    status: "Pending",
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  // FETCH API DATA
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.id,
          name: "Employee " + item.id,
          title: item.title,
          description: "Sample task from API",
          status: item.completed ? "Completed" : "Pending",
        }));
        setTasks(formatted);
      });
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD TASK (CREATE)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE
      const updatedTasks = tasks.map((task) =>
        task.id === editId ? { ...task, ...form } : task
      );
      setTasks(updatedTasks);
      setEditId(null);
    } else {
      // CREATE
      const newTask = {
        id: Date.now(),
        ...form,
      };
      setTasks([...tasks, newTask]);
    }

    // RESET FORM
    setForm({
      name: "",
      title: "",
      description: "",
      status: "Pending",
    });
  };

  // DELETE TASK
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // EDIT TASK
  const handleEdit = (task) => {
    setForm(task);
    setEditId(task.id);
  };

  // SEARCH FILTER
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Employee Task Manager</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search tasks..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Employee Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="title"
          placeholder="Task Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option>Pending</option>
          <option>Completed</option>
        </select>

        <button type="submit">
          {editId ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* TASK LIST */}
      <div className="task-list">
        {filteredTasks.map((task) => (
          <div key={task.id} className="task">
            <h3>{task.name}</h3>
            <p><b>{task.title}</b></p>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>

            <button onClick={() => handleEdit(task)}>Edit</button>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;