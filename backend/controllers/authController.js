const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
require('dotenv').config();

// Εγγραφή χρήστη
exports.register = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Παρακαλώ συμπληρώστε όλα τα πεδία.' });
    }

    const checkEmail = 'SELECT * FROM users WHERE email = ?';
    db.query(checkEmail, [email], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        if (results.length > 0) return res.status(400).json({ message: 'Το email χρησιμοποιείται ήδη.' });

        const hashedPassword = bcrypt.hashSync(password, 10);
        const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
        db.query(sql, [name, email, hashedPassword], (err, result) => {
            if (err) return res.status(500).json({ message: 'Σφάλμα κατά την εγγραφή.' });
            res.status(201).json({ message: 'Εγγραφή επιτυχής!' });
        });
    });
};

// Σύνδεση χρήστη
exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Παρακαλώ συμπληρώστε όλα τα πεδία.' });
    }

    const sql = 'SELECT * FROM users WHERE email = ?';
    db.query(sql, [email], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        if (results.length === 0) return res.status(400).json({ message: 'Λάθος email ή password.' });

        const user = results[0];
        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Λάθος email ή password.' });

        const token = jwt.sign(
            { user_id: user.user_id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Σύνδεση επιτυχής!',
            token,
            user: { user_id: user.user_id, name: user.name, email: user.email }
        });
    });
};