const db = require('../config/db');

// Επιστροφή όλων των παραστάσεων (με φίλτρα)
exports.getShows = (req, res) => {
    const { theatreId, title } = req.query;
    let sql = 'SELECT s.*, t.name as theatre_name FROM shows s JOIN theatres t ON s.theatre_id = t.theatre_id WHERE 1=1';
    const params = [];

    if (theatreId) {
        sql += ' AND s.theatre_id = ?';
        params.push(theatreId);
    }
    if (title) {
        sql += ' AND s.title LIKE ?';
        params.push(`%${title}%`);
    }

    db.query(sql, params, (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        res.json(results);
    });
};

// Επιστροφή μιας παράστασης με βάση το id
exports.getShowById = (req, res) => {
    const sql = 'SELECT s.*, t.name as theatre_name FROM shows s JOIN theatres t ON s.theatre_id = t.theatre_id WHERE s.show_id = ?';
    db.query(sql, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        if (results.length === 0) return res.status(404).json({ message: 'Η παράσταση δεν βρέθηκε.' });
        res.json(results[0]);
    });
};

// Επιστροφή showtimes για συγκεκριμένη παράσταση
exports.getShowtimes = (req, res) => {
    const sql = 'SELECT * FROM showtimes WHERE show_id = ?';
    db.query(sql, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        res.json(results);
    });
};

// Επιστροφή κατηγοριών εισιτηρίων για συγκεκριμένο showtime
exports.getTicketCategories = (req, res) => {
    const sql = 'SELECT * FROM ticket_categories WHERE showtime_id = ?';
    db.query(sql, [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        res.json(results);
    });
};