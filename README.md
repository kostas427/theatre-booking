# 🎭 Theatre Booking App

Εφαρμογή κινητού για κράτηση θέσεων σε θεατρικές παραστάσεις. Αναπτύχθηκε με React Native για το frontend, Node.js/Express για το backend και MariaDB για τη βάση δεδομένων.

## Τεχνολογίες
- **Frontend:** React Native (Expo)
- **Backend:** Node.js & Express
- **Database:** MariaDB
- **Authentication:** JWT (JSON Web Tokens)

## Λειτουργικότητα
- Εγγραφή και σύνδεση χρήστη με JWT
- Προβολή λίστας θεάτρων με αναζήτηση
- Προβολή παραστάσεων ανά θέατρο
- Προβολή διαθέσιμων ημερομηνιών/ωρών
- Κράτηση εισιτηρίων ανά κατηγορία
- Προβολή και ακύρωση κρατήσεων
- Προφίλ χρήστη

## Εγκατάσταση

### Προαπαιτούμενα
- Node.js v18+
- MariaDB
- Expo Go (για κινητό)

### Βάση Δεδομένων
1. Εγκατάσταση MariaDB
2. Σύνδεση: `mysql -u root -p`
3. Εκτέλεση: `source database/theatre_booking_schema.sql`

### Backend
1. `cd backend`
2. `npm install`
3. Δημιουργία αρχείου `.env`:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=theatre_booking
JWT_SECRET=your_secret
PORT=3000

4. `node server.js`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npx expo start`

## API Endpoints
- `POST /auth/register` — Εγγραφή χρήστη
- `POST /auth/login` — Σύνδεση χρήστη
- `GET /theatres` — Λίστα θεάτρων
- `GET /shows` — Λίστα παραστάσεων
- `GET /shows/:id/showtimes` — Διαθέσιμες ημερομηνίες
- `GET /shows/showtimes/:id/categories` — Κατηγορίες εισιτηρίων
- `POST /reservations` — Δημιουργία κράτησης
- `GET /reservations/my` — Κρατήσεις χρήστη
- `PUT /reservations/:id/cancel` — Ακύρωση κράτησης