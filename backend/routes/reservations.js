const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const auth = require('../middleware/auth');

router.post('/', auth, reservationController.createReservation);
router.get('/my', auth, reservationController.getUserReservations);
router.put('/:id/cancel', auth, reservationController.cancelReservation);

module.exports = router;