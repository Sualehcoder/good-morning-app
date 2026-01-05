const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const app = express();

app.use(cors());
app.use(express.json());

// DATABASE CONNECTION
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'morning_db',
  password: 'itisme123', // <--- CHECK YOUR PASSWORD HERE
  port: 5432,
});

// 1. Test Route
app.get('/', (req, res) => {
  res.send('Backend is working!');
});

// 2. Submit Route (Saves Data)
app.post('/submit', async (req, res) => {
    const { name, phone, email } = req.body;
    try {
        const newEntry = await pool.query(
            "INSERT INTO users (name, phone, email) VALUES ($1, $2, $3) RETURNING *",
            [name, phone, email]
        );
        res.json(newEntry.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// 3. NEW: Get All Users Route (Reads Data)
app.get('/users', async (req, res) => {
    try {
        const allUsers = await pool.query("SELECT * FROM users ORDER BY id DESC");
        res.json(allUsers.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});