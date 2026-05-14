const Utilisateur = require('../models/User');


const getEtudiants = async (req, res) => {
  try {
    const etudiants = await Utilisateur.find({ role: 'etudiant' }).select('-mot_de_passe');
    res.json(etudiants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getUtilisateur = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.params.id).select('-mot_de_passe');
    if (!utilisateur) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    res.json(utilisateur);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const bloquerUtilisateur = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.params.id);
    if (!utilisateur) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    utilisateur.statut = utilisateur.statut === 'bloque' ? 'actif' : 'bloque';
    await utilisateur.save();

    res.json({ message: `Utilisateur ${utilisateur.statut}`, utilisateur });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const rechargerSolde = async (req, res) => {
  try {
    const { montant } = req.body;
    if (!montant || montant <= 0) return res.status(400).json({ message: 'Montant invalide' });

    const utilisateur = await Utilisateur.findById(req.params.id);
    if (!utilisateur) return res.status(404).json({ message: 'Utilisateur non trouvé' });
    if (utilisateur.role !== 'etudiant') return res.status(400).json({ message: 'Seulement pour les étudiants' });

    utilisateur.solde += montant;
    await utilisateur.save();

    res.json({ message: 'Solde rechargé avec succès', solde: utilisateur.solde });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getEtudiants, getUtilisateur, bloquerUtilisateur, rechargerSolde };