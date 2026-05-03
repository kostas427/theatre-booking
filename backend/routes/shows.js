const express = require('express');
const router = express.Router();
const showController = require('../controllers/showController');

router.get('/', showController.getShows);
router.get('/:id', showController.getShowById);
router.get('/:id/showtimes', showController.getShowtimes);
router.get('/showtimes/:id/categories', showController.getTicketCategories);

module.exports = router;