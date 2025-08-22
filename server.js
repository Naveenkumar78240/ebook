const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // replace with your MySQL username
    password: '', // replace with your MySQL password
    database: 'ebook_store'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connected to MySQL database');
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
// Get all books
app.get('/api/books', (req, res) => {
    const sql = 'SELECT * FROM books';
    db.query(sql, (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Add a new book
app.post('/api/books', (req, res) => {
    const { sno, callNo, title, author, publisher, driveLink } = req.body;
    const sql = 'INSERT INTO books (sno, call_no, title, author, publisher, drive_link) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [sno, callNo, title, author, publisher, driveLink], (err, result) => {
        if (err) throw err;
        res.json({ id: result.insertId, message: 'Book added successfully' });
    });
});

// Search books
app.get('/api/books/search', (req, res) => {
    const searchTerm = req.query.term;
    const sql = 'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR publisher LIKE ?';
    db.query(sql, [`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 