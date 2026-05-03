const express = require('express');
const router = express.Router();
const theatreController = require('../controllers/theatreController');

router.get('/', theatreController.getTheatres);
router.get('/:id', theatreController.getTheatreById);

module.exports = router;