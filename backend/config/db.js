const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('Σφάλμα σύνδεσης με τη βάση δεδομένων:', err);
        return;
    }
    console.log('Επιτυχής σύνδεση με τη βάση δεδομένων!');
});

module.exports = db;