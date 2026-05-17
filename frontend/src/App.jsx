import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API = "http://localhost:5050/tasks";

  // load tasks
  useEffect(() => {

    const fetchTasks = async () => {

      try {

        const res = await axios.get(API);
        setTasks(res.data);

      } catch (err) {

        setError("Backend connection failed");

      } finally {

        setLoading(false);

      }

    };

    fetchTasks();

  }, []);

  // add task
  const addTask = async () => {

    if (!title.trim()) return;

    try {

      const res = await axios.post(API, {
        title,
      });

      setTasks([...tasks, res.data]);
      setTitle("");

    } catch (err) {

      setError("Failed to add task");

    }

  };

  // delete task
  const deleteTask = async (id) => {

    try {

      await axios.delete(`${API}/${id}`);

      setTasks(tasks.filter(t => t.id !== id));

    } catch (err) {

      setError("Delete failed");

    }

  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h1 className="text-center mb-4">
          Todo App
        </h1>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <div className="d-flex gap-2 mb-4">

          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
          />

          <button
            className="btn btn-primary"
            onClick={addTask}
          >
            Add
          </button>

        </div>

        {loading ? (

          <p>Loading...</p>

        ) : (

          <ul className="list-group">

            {tasks.map((t) => (

              <li
                key={t.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >

                {t.title}

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(t.id)}
                >
                  Delete
                </button>

              </li>

            ))}

          </ul>

        )}

      </div>

    </div>

  );

}

export default App;