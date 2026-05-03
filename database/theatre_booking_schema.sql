-- ============================================================
-- Theatre Booking App - Database Schema (MariaDB)
-- ============================================================

CREATE DATABASE IF NOT EXISTS theatre_booking CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE theatre_booking;

-- ============================================================
-- 1. USERS
-- ============================================================
CREATE TABLE users (
    user_id     INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100)        NOT NULL,
    email       VARCHAR(150)        NOT NULL UNIQUE,
    password    VARCHAR(255)        NOT NULL,          -- bcrypt hashed
    created_at  DATETIME            DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 2. THEATRES
-- ============================================================
CREATE TABLE theatres (
    theatre_id  INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(150)        NOT NULL,
    location    VARCHAR(255)        NOT NULL,
    description TEXT
);

-- ============================================================
-- 3. SHOWS
-- ============================================================
CREATE TABLE shows (
    show_id     INT AUTO_INCREMENT PRIMARY KEY,
    theatre_id  INT                 NOT NULL,
    title       VARCHAR(200)        NOT NULL,
    description TEXT,
    duration    INT                 NOT NULL,          -- λεπτά
    age_rating  VARCHAR(10),                           -- π.χ. '18+', 'PG'
    FOREIGN KEY (theatre_id) REFERENCES theatres(theatre_id) ON DELETE CASCADE
);

-- ============================================================
-- 4. SHOWTIMES
-- ============================================================
CREATE TABLE showtimes (
    showtime_id     INT AUTO_INCREMENT PRIMARY KEY,
    show_id         INT             NOT NULL,
    show_date       DATE            NOT NULL,
    show_time       TIME            NOT NULL,
    total_seats     INT             NOT NULL DEFAULT 100,
    available_seats INT             NOT NULL DEFAULT 100,
    FOREIGN KEY (show_id) REFERENCES shows(show_id) ON DELETE CASCADE
);

-- ============================================================
-- 5. TICKET CATEGORIES
-- ============================================================
CREATE TABLE ticket_categories (
    category_id     INT AUTO_INCREMENT PRIMARY KEY,
    showtime_id     INT             NOT NULL,
    name            VARCHAR(50)     NOT NULL,          -- π.χ. 'Κανονικό', 'VIP', 'Φοιτητικό'
    price           DECIMAL(6,2)    NOT NULL,
    total_seats     INT             NOT NULL,
    available_seats INT             NOT NULL,
    FOREIGN KEY (showtime_id) REFERENCES showtimes(showtime_id) ON DELETE CASCADE
);

-- ============================================================
-- 6. RESERVATIONS
-- ============================================================
CREATE TABLE reservations (
    reservation_id  INT AUTO_INCREMENT PRIMARY KEY,
    user_id         INT             NOT NULL,
    showtime_id     INT             NOT NULL,
    status          ENUM('confirmed', 'cancelled') DEFAULT 'confirmed',
    created_at      DATETIME        DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id)      REFERENCES users(user_id)         ON DELETE CASCADE,
    FOREIGN KEY (showtime_id)  REFERENCES showtimes(showtime_id) ON DELETE CASCADE
);

-- ============================================================
-- 7. RESERVATION ITEMS  (ανά κατηγορία εισιτηρίων)
-- ============================================================
CREATE TABLE reservation_items (
    item_id         INT AUTO_INCREMENT PRIMARY KEY,
    reservation_id  INT             NOT NULL,
    category_id     INT             NOT NULL,
    quantity        INT             NOT NULL CHECK (quantity > 0),
    unit_price      DECIMAL(6,2)    NOT NULL,          -- τιμή τη στιγμή κράτησης
    FOREIGN KEY (reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id)    REFERENCES ticket_categories(category_id) ON DELETE CASCADE
);

-- ============================================================
-- SAMPLE DATA
-- ============================================================

INSERT INTO theatres (name, location, description) VALUES
('Εθνικό Θέατρο',   'Αθήνα, Αγίου Κωνσταντίνου 22', 'Το μεγαλύτερο θέατρο της Ελλάδας'),
('Θέατρο Αλίκη',    'Αθήνα, Αμερικής 3',             'Κεντρικό θέατρο στο κέντρο της Αθήνας'),
('Δημοτικό Θέατρο Πειραιά', 'Πειραιάς, Πλ. Θεάτρου', 'Ιστορικό θέατρο του Πειραιά');

INSERT INTO shows (theatre_id, title, description, duration, age_rating) VALUES
(1, 'Αντιγόνη',          'Τραγωδία του Σοφοκλή',              120, 'PG'),
(1, 'Ο Βυσσινόκηπος',    'Κωμωδία του Τσέχοφ',                150, 'PG'),
(2, 'Ένα Τραμ που λέγεται Πόθος', 'Δράμα του Τένεσι Ουίλιαμς', 130, '16+'),
(3, 'Ηλέκτρα',           'Αρχαία τραγωδία',                   110, 'PG');

INSERT INTO showtimes (show_id, show_date, show_time, total_seats, available_seats) VALUES
(1, '2025-06-10', '20:00:00', 200, 200),
(1, '2025-06-11', '20:00:00', 200, 200),
(2, '2025-06-12', '19:30:00', 150, 150),
(3, '2025-06-13', '21:00:00', 180, 180),
(4, '2025-06-14', '20:00:00', 120, 120);

INSERT INTO ticket_categories (showtime_id, name, price, total_seats, available_seats) VALUES
(1, 'Κανονικό',    15.00, 150, 150),
(1, 'Φοιτητικό',   8.00,   30,  30),
(1, 'VIP',         25.00,  20,  20),
(2, 'Κανονικό',    15.00, 150, 150),
(2, 'Φοιτητικό',   8.00,   50,  50),
(3, 'Κανονικό',    20.00, 100, 100),
(3, 'VIP',         35.00,  50,  50),
(4, 'Κανονικό',    18.00, 130, 130),
(4, 'Φοιτητικό',  10.00,   50,  50),
(5, 'Κανονικό',    12.00, 100, 100),
(5, 'Φοιτητικό',   6.00,   20,  20);
