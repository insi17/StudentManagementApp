import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:5000/students";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  async function loadStudents() {
    const res = await fetch(API);
    const data = await res.json();
    if (!res.ok) throw new Error("Could not load students");
    setStudents(data);
  }

  useEffect(() => {
    loadStudents().catch(err => alert(err.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const student = { name, email, course };

    try {
      const res = await fetch(
        editId !== null ? `${API}/${editId}` : API,
        {
          method: editId !== null ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(student)
        }
      );

      if (!res.ok) throw new Error("Unable to save student");

      await loadStudents();

      setName("");
      setEmail("");
      setCourse("");
      setEditId(null);
      alert("Student saved successfully!");
    } catch (err) {
      alert(err.message);
    }
  }

  function editStudent(student) {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course || "");
    setEditId(student.id);
  }

  async function deleteStudent(id) {
    if (!window.confirm("Delete this student?")) return;

    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) throw new Error("Unable to delete student");

      await loadStudents();
    } catch (err) {
      alert(err.message);
    }
  }

  const filteredStudents = students.filter(student =>
    `${student.name} ${student.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>Student Management System</h1>
        <p>Register and manage student information</p>
      </header>

      <main>
        <section className="form-card">
          <h2>{editId !== null ? "Edit Student" : "Student Registration"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              placeholder="Student Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <select
              value={course}
              onChange={e => setCourse(e.target.value)}
              required
            >
              <option value="">Select Course</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
            </select>

            <button type="submit">
              {editId !== null ? "Update Student" : "Register Student"}
            </button>
          </form>
        </section>

        <section className="list-card">
          <h2>Registered Students ({students.length})</h2>

          <input
            placeholder="Search student by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          {filteredStudents.length === 0 ? (
            <p className="empty">No students found.</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.course}</td>
                      <td>
                        <button onClick={() => editStudent(student)}>
                          Edit
                        </button>
                        <button
                          className="delete"
                          onClick={() => deleteStudent(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;