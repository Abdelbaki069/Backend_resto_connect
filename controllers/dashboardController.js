const Utilisateur = require('../models/User');
const Reservation = require('../models/Reservation');
const Transaction = require('../models/Transaction');
const TableauDeBord = require('../models/TableauDeBord');


const getDashboard = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const nb_etudiants = await Utilisateur.countDocuments({ role: 'etudiant' });

    const nb_reserv_jour = await Reservation.countDocuments({
      date_reservation: { $gte: today, $lt: tomorrow }
    });

    const nb_repas_consommes = await Reservation.countDocuments({
      statut: 'consommee',
      date_reservation: { $gte: today, $lt: tomorrow }
    });

    const recettes = await Transaction.aggregate([
      { $match: { type: 'recharge', date_transaction: { $gte: today, $lt: tomorrow } } },
      { $group: { _id: null, total: { $sum: '$montant' } } }
    ]);

    const recettes_jour = recettes.length > 0 ? recettes[0].total : 0;

    await TableauDeBord.findOneAndUpdate(
      { date_stat: today },
      { nb_etudiants, nb_reserv_jour, nb_repas_consommes },
      { upsert: true }
    );

    res.json({ nb_etudiants, nb_reserv_jour, nb_repas_consommes, recettes_jour });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboard };