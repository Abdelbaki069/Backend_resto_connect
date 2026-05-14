const Utilisateur = require('../models/User');
const Transaction = require('../models/Transaction');


const getProfil = async (req, res) => {
  try {
    const etudiant = await Utilisateur.findById(req.utilisateur.id).select('-mot_de_passe');
    if (!etudiant) return res.status(404).json({ message: 'Étudiant non trouvé' });
    res.json(etudiant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getSolde = async (req, res) => {
  try {
    const etudiant = await Utilisateur.findById(req.utilisateur.id).select('solde');
    if (!etudiant) return res.status(404).json({ message: 'Étudiant non trouvé' });
    res.json({ solde: etudiant.solde });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ id_etudiant: req.utilisateur.id })
      .sort({ date_transaction: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfil, getSolde, getTransactions };