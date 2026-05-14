const express = require('express');
const router = express.Router();
const { getPlats, getPlat, creerPlat, modifierPlat, supprimerPlat } = require('../controllers/platController');
const { proteger, adminSeulement } = require('../middleware/authMiddleware');


router.get('/', getPlats);
router.get('/:id', getPlat);


router.post('/', proteger, adminSeulement, creerPlat);
router.put('/:id', proteger, adminSeulement, modifierPlat);
router.delete('/:id', proteger, adminSeulement, supprimerPlat);

module.exports = router;