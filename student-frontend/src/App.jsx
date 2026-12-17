import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', course: 'BSc IT', branch: '', semester: '', cgpa: ''
  });

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data.data || []);
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, form);
        alert('Student Updated!');
      } else {
        await axios.post(API_URL, form);
        alert('Student Added!');
      }
      setForm({ name: '', email: '', phone: '', course: 'BSc IT', branch: '', semester: '', cgpa: '' });
      setShowForm(false);
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || 'Error!');
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone || '',
      course: student.course,
      branch: student.branch || '',
      semester: student.semester || '',
      cgpa: student.cgpa || ''
    });
    setEditingId(student.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setForm({ name: '', email: '', phone: '', course: 'BSc IT', branch: '', semester: '', cgpa: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete karna hai?')) {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    }
  };

  const handleSearch = async () => {
    if (!search) { fetchStudents(); return; }
    const res = await axios.get(`${API_URL}/search/${search}`);
    setStudents(res.data.data || []);
  };

  const handleToppers = async () => {
    const res = await axios.get(`${API_URL}/toppers`);
    setStudents(res.data.data || []);
  };

  const toppersCount = students.filter(s => s.cgpa >= 7).length;

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🎓 <span>EduManage</span></div>
        <div className="header-stats">
          <span>Total: <b>{students.length}</b></span>
          <span>Toppers: <b>{toppersCount}</b></span>
        </div>
      </header>

      <div className="container">
        <div className="topbar">
          <div>
            <h1>Student Management</h1>
            <p>Manage all students, courses & CGPA in one place</p>
          </div>
          <button className="btn-primary" onClick={() => showForm ? handleCancel() : setShowForm(true)}>
            {showForm ? '✕ Close' : '+ Add Student'}
          </button>
        </div>

        <div className="search-bar">
          <input placeholder="🔍 Name se search karo... e.g. Ankit" value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()} />
          <button onClick={handleSearch}>Search</button>
          <button className="btn-outline" onClick={fetchStudents}>All Students</button>
          <button className="btn-gold" onClick={handleToppers}>🏆 Toppers Only</button>
        </div>

        <div className="stats-grid">
          <div className="stat-card blue"><h3>{students.length}</h3><p>Total Students</p></div>
          <div className="stat-card green"><h3>{toppersCount}</h3><p>CGPA 7+ Toppers</p></div>
          <div className="stat-card purple"><h3>{new Set(students.map(s => s.course)).size}</h3><p>Total Courses</p></div>
          <div className="stat-card orange"><h3>{students.length ? (students.reduce((a, s) => a + (s.cgpa || 0), 0) / students.length).toFixed(2) : '0.00'}</h3><p>Average CGPA</p></div>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="form-card">
            <h3>{editingId ? '✏️ Student Edit Karo' : '✨ New Student Add Karo'}</h3>
            <div className="form-grid">
              <div><label>Full Name *</label><input name="name" placeholder="e.g. Ankit Kashyap" value={form.name} onChange={handleChange} required /></div>
              <div><label>Email *</label><input name="email" type="email" placeholder="ankit@gmail.com" value={form.email} onChange={handleChange} required /></div>
              <div><label>Phone</label><input name="phone" placeholder="82911988XX" value={form.phone} onChange={handleChange} /></div>
              <div><label>Course</label><select name="course" value={form.course} onChange={handleChange}><option>BSc IT</option><option>BCA</option><option>BTech</option><option>MSc IT</option><option>BCom</option></select></div>
              <div><label>Branch</label><input name="branch" placeholder="Information Technology" value={form.branch} onChange={handleChange} /></div>
              <div><label>Semester</label><input name="semester" type="number" placeholder="6" value={form.semester} onChange={handleChange} /></div>
              <div><label>CGPA</label><input name="cgpa" type="number" step="0.01" min="0" max="10" placeholder="9.97" value={form.cgpa} onChange={handleChange} /></div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn-primary full">{editingId ? 'Update Student →' : 'Save Student →'}</button>
              {editingId && <button type="button" className="btn-cancel" onClick={handleCancel}>Cancel</button>}
            </div>
          </form>
        )}

        <div className="table-card">
          <div className="table-head"><h3>All Students ({students.length})</h3><span>PostgreSQL Live Data</span></div>
          {loading ? <p className="loading">Loading...</p> : students.length === 0 ? (
            <div className="empty"><div className="empty-icon">📭</div><p>Koi student nahi mila</p><button onClick={fetchStudents}>Refresh Karo</button></div>
          ) : (
            <table>
              <thead><tr><th>Student</th><th>Course</th><th>Semester</th><th>CGPA</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td><div className="student-cell"><div className="avatar">{s.name?.charAt(0).toUpperCase()}</div><div><b>{s.name}</b><span>{s.email}<br />{s.phone}</span></div></div></td>
                    <td><span className="badge">{s.course}</span><br /><small>{s.branch}</small></td>
                    <td>Sem {s.semester}</td>
                    <td><b>{s.cgpa}</b></td>
                    <td>{s.cgpa >= 7 ? <span className="pill green">🏆 Topper</span> : s.cgpa >= 5 ? <span className="pill blue">Good</span> : <span className="pill red">Need Focus</span>}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button className="btn-edit" onClick={() => handleEdit(s)}>✏️ Edit</button>
                        <button className="btn-delete" onClick={() => handleDelete(s.id)}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <p className="footer">Built by Ankit Kashyap • Java + Spring Boot + PostgreSQL + React</p>
      </div>
    </div>
  );
}

export default App;