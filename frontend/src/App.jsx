import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [users, setUsers] = useState([]); // Store the list of users

  // Load users when page opens
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      alert("Success!");
      fetchUsers(); // Refresh the list instantly
      setFormData({ name: '', phone: '', email: '' }); // Clear form
    } catch (error) {
      alert("Error submitting.");
    }
  };

  return (
    <div className="page-background">
      <div className="container">
        <h1 className="greeting">Good Morning! ☀️</h1>
        
        {/* THE FORM */}
        <div className="form-box">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Phone</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>

        {/* THE LIST */}
        <div className="user-list">
          <h2>Registered Users</h2>
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <strong>{user.name}</strong> <br/>
              <small>{user.email}</small>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;