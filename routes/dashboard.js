const express = require('express');
const router = express.Router();
const { getDashboard } = require('../controllers/dashboardController');
const { proteger, adminSeulement } = require('../middleware/authMiddleware');

router.get('/', proteger, adminSeulement, getDashboard);

module.exports = router;