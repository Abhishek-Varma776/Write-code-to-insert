import { Edit3, Plus, RefreshCw, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const API_URL = "http://localhost:5000/api/students";
const emptyForm = { name: "", email: "", course: "", age: "" };

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const isEditing = useMemo(() => Boolean(editingId), [editingId]);

  async function fetchStudents() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch students");
      }

      setStudents(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const payload = {
      ...form,
      age: Number(form.age)
    };

    try {
      const response = await fetch(isEditing ? `${API_URL}/${editingId}` : API_URL, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save student");
      }

      setMessage(isEditing ? "Student updated successfully." : "Student inserted successfully.");
      resetForm();
      fetchStudents();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  function startEdit(student) {
    setEditingId(student._id);
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      age: String(student.age)
    });
    setMessage("");
  }

  async function deleteStudent(id) {
    const confirmed = window.confirm("Delete this student?");

    if (!confirmed) {
      return;
    }

    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete student");
      }

      setMessage(data.message);
      fetchStudents();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="app-shell">
      <section className="panel form-panel">
        <div>
          <p className="eyebrow">MERN CRUD</p>
          <h1>Mongoose Student Records</h1>
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter student name"
              required
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="student@example.com"
              required
            />
          </label>

          <label>
            Course
            <input
              name="course"
              value={form.course}
              onChange={handleChange}
              placeholder="MERN Stack"
              required
            />
          </label>

          <label>
            Age
            <input
              name="age"
              type="number"
              min="1"
              value={form.age}
              onChange={handleChange}
              placeholder="21"
              required
            />
          </label>

          <div className="actions">
            <button type="submit" disabled={saving}>
              {isEditing ? <Edit3 size={18} /> : <Plus size={18} />}
              {saving ? "Saving..." : isEditing ? "Update" : "Insert"}
            </button>
            {isEditing && (
              <button type="button" className="secondary" onClick={resetForm}>
                <X size={18} />
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && <p className="status">{message}</p>}
      </section>

      <section className="panel list-panel">
        <div className="list-header">
          <div>
            <p className="eyebrow">Documents</p>
            <h2>Fetched Students</h2>
          </div>
          <button type="button" className="icon-button" onClick={fetchStudents} title="Refresh students">
            <RefreshCw size={18} />
          </button>
        </div>

        {loading ? (
          <p className="muted">Fetching documents...</p>
        ) : students.length === 0 ? (
          <p className="muted">No documents found. Insert one from the form.</p>
        ) : (
          <div className="student-list">
            {students.map((student) => (
              <article className="student-card" key={student._id}>
                <div>
                  <h3>{student.name}</h3>
                  <p>{student.email}</p>
                  <span>
                    {student.course} | Age {student.age}
                  </span>
                </div>
                <div className="row-actions">
                  <button type="button" className="icon-button" onClick={() => startEdit(student)} title="Edit student">
                    <Edit3 size={17} />
                  </button>
                  <button type="button" className="icon-button danger" onClick={() => deleteStudent(student._id)} title="Delete student">
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
