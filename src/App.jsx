import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
  const savedStudents = localStorage.getItem("students");
  return savedStudents ? JSON.parse(savedStudents) : [];
});
useEffect(() => {
  localStorage.setItem("students", JSON.stringify(students));
}, [students]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !course) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      setStudents(students.map(student =>
        student.id === editId
          ? { ...student, name, email, course }
          : student
      ));
      setEditId(null);
    } else {
      setStudents([
        ...students,
        { id: Date.now(), name, email, course }
      ]);
    }

    setName("");
    setEmail("");
    setCourse("");
  }

  function editStudent(student) {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
  }

  function deleteStudent(id) {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter(student => student.id !== id));
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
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
              type="text"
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
            type="text"
            placeholder="Search student by name..."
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
  
      
                  