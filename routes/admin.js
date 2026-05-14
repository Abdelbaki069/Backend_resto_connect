const express = require('express');
const router = express.Router();
const { getEtudiants, getUtilisateur, bloquerUtilisateur, rechargerSolde } = require('../controllers/adminController');
const { proteger, adminSeulement } = require('../middleware/authMiddleware');

router.use(proteger, adminSeulement);

router.get('/etudiants', getEtudiants);
router.get('/etudiants/:id', getUtilisateur);
router.put('/etudiants/:id/bloquer', bloquerUtilisateur);
router.put('/etudiants/:id/recharger', rechargerSolde);

module.exports = router;