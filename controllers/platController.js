const Plat = require('../models/Plat');


const getPlats = async (req, res) => {
  try {
    const plats = await Plat.find({ est_disponible: true });
    res.json(plats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getPlat = async (req, res) => {
  try {
    const plat = await Plat.findById(req.params.id);
    if (!plat) return res.status(404).json({ message: 'Plat non trouvé' });
    res.json(plat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const creerPlat = async (req, res) => {
  try {
    const plat = await Plat.create(req.body);
    res.status(201).json(plat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const modifierPlat = async (req, res) => {
  try {
    const plat = await Plat.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!plat) return res.status(404).json({ message: 'Plat non trouvé' });
    res.json(plat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const supprimerPlat = async (req, res) => {
  try {
    const plat = await Plat.findByIdAndDelete(req.params.id);
    if (!plat) return res.status(404).json({ message: 'Plat non trouvé' });
    res.json({ message: 'Plat supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getPlats, getPlat, creerPlat, modifierPlat, supprimerPlat };