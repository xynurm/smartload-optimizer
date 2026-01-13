const express = require('express');
const router = express.Router();
const optimizerController = require('../controllers/optimizer.controller');

router.post('/optimize', optimizerController.optimize);

module.exports = router;
