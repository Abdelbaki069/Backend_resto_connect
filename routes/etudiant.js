const express = require('express');
const router = express.Router();
const { getProfil, getSolde, getTransactions } = require('../controllers/etudiantController');
const { proteger } = require('../middleware/authMiddleware');


router.use(proteger);

router.get('/profil', getProfil);
router.get('/solde', getSolde);
router.get('/transactions', getTransactions);

module.exports = router;