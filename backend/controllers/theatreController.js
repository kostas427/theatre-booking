const db = require('../config/db');

// Επιστροφή όλων των θεάτρων
exports.getTheatres = (req, res) => {
    const sql = 'SELECT * FROM theatres';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        res.json(results);
    });
};

// Επιστροφή ενός θεάτρου με βάση το id
exports.getTheatreById = (req, res) => {
    const sql = 'SELECT * FROM theatres WHERE theatre_id = ?';
    db.query(sql, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        if (results.length === 0) return res.status(404).json({ message: 'Το θέατρο δεν βρέθηκε.' });
        res.json(results[0]);
    });
};