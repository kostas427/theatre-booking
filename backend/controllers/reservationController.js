const db = require('../config/db');

// Δημιουργία κράτησης
exports.createReservation = (req, res) => {
    const { showtime_id, items } = req.body;
    const user_id = req.user.user_id;

    if (!showtime_id || !items || items.length === 0) {
        return res.status(400).json({ message: 'Παρακαλώ συμπληρώστε όλα τα πεδία.' });
    }

    const reservationSql = 'INSERT INTO reservations (user_id, showtime_id) VALUES (?, ?)';
    db.query(reservationSql, [user_id, showtime_id], (err, result) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα κατά τη δημιουργία κράτησης.' });

        const reservation_id = result.insertId;
        const itemValues = items.map(item => [reservation_id, item.category_id, item.quantity, item.unit_price]);
        const itemsSql = 'INSERT INTO reservation_items (reservation_id, category_id, quantity, unit_price) VALUES ?';

        db.query(itemsSql, [itemValues], (err) => {
            if (err) return res.status(500).json({ message: 'Σφάλμα κατά την αποθήκευση εισιτηρίων.' });

            // Ενημέρωση διαθέσιμων θέσεων
            items.forEach(item => {
                db.query(
                    'UPDATE ticket_categories SET available_seats = available_seats - ? WHERE category_id = ?',
                    [item.quantity, item.category_id]
                );
            });

            res.status(201).json({ message: 'Κράτηση επιτυχής!', reservation_id });
        });
    });
};

// Επιστροφή κρατήσεων χρήστη
exports.getUserReservations = (req, res) => {
    const user_id = req.user.user_id;
    const sql = `
        SELECT r.reservation_id, r.status, r.created_at,
               s.title as show_title, t.name as theatre_name,
               st.show_date, st.show_time,
               ri.quantity, ri.unit_price, tc.name as category_name
        FROM reservations r
        JOIN showtimes st ON r.showtime_id = st.showtime_id
        JOIN shows s ON st.show_id = s.show_id
        JOIN theatres t ON s.theatre_id = t.theatre_id
        JOIN reservation_items ri ON r.reservation_id = ri.reservation_id
        JOIN ticket_categories tc ON ri.category_id = tc.category_id
        WHERE r.user_id = ?
        ORDER BY r.created_at DESC
    `;
    db.query(sql, [user_id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        res.json(results);
    });
};

// Ακύρωση κράτησης
exports.cancelReservation = (req, res) => {
    const user_id = req.user.user_id;
    const reservation_id = req.params.id;

    const checkSql = 'SELECT * FROM reservations WHERE reservation_id = ? AND user_id = ?';
    db.query(checkSql, [reservation_id, user_id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Σφάλμα βάσης δεδομένων.' });
        if (results.length === 0) return res.status(404).json({ message: 'Η κράτηση δεν βρέθηκε.' });

        const updateSql = 'UPDATE reservations SET status = "cancelled" WHERE reservation_id = ?';
        db.query(updateSql, [reservation_id], (err) => {
            if (err) return res.status(500).json({ message: 'Σφάλμα κατά την ακύρωση.' });
            res.json({ message: 'Η κράτηση ακυρώθηκε επιτυχώς!' });
        });
    });
};