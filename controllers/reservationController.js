const Reservation = require('../models/Reservation');
const Utilisateur = require('../models/User');
const Plat = require('../models/Plat');
const Transaction = require('../models/Transaction');
const TableauDeBord = require('../models/TableauDeBord');
const QRCode = require('qrcode');
const crypto = require('crypto');


const creerReservation = async (req, res) => {
  try {
    const { id_plat, date_repas } = req.body;

    
    const plat = await Plat.findById(id_plat);
    if (!plat) return res.status(404).json({ message: 'Plat non trouvé' });
    if (!plat.est_disponible) return res.status(400).json({ message: 'Plat non disponible' });

    
    const etudiant = await Utilisateur.findById(req.utilisateur.id);
    if (etudiant.solde < plat.prix) return res.status(400).json({ message: 'Solde insuffisant' });

    const codeUnique = crypto.randomBytes(32).toString('hex');
    const dateExpiration = new Date();
    dateExpiration.setHours(dateExpiration.getHours() + 24);

    const reservation = await Reservation.create({
      id_etudiant:      etudiant._id,
      id_plat:          plat._id,
      date_reservation: new Date(),
      date_repas:       date_repas,
      statut:           'validee',
      prix_total:       plat.prix,
      qrcode: {
        code_unique:     codeUnique,
        date_expiration: dateExpiration,
        utilise:         false,
      }
    });

    
    etudiant.solde -= plat.prix;
    await etudiant.save();


    await Transaction.create({
      id_etudiant:      etudiant._id,
      id_reservation:   reservation._id,
      montant:          plat.prix,
      type:             'debit',
      description:      `Réservation: ${plat.nom}`,
      solde_apres:      etudiant.solde,
      date_transaction: new Date(),
    });

    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    await TableauDeBord.findOneAndUpdate(
      { date_stat: today },
      { $inc: { nb_reserv_jour: 1 } },
      { upsert: true }
    );

    
    const qrImage = await QRCode.toDataURL(codeUnique);

    res.status(201).json({ reservation, qrImage });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMesReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ id_etudiant: req.utilisateur.id })
      .populate('id_plat', 'nom prix categorie')
      .sort({ date_reservation: -1 });
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const annulerReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Réservation non trouvée' });
    if (reservation.id_etudiant.toString() !== req.utilisateur.id)
      return res.status(403).json({ message: 'Non autorisé' });
    if (reservation.statut !== 'validee')
      return res.status(400).json({ message: 'Réservation ne peut pas être annulée' });

    reservation.statut = 'annulee';
    await reservation.save();

    
    const etudiant = await Utilisateur.findById(req.utilisateur.id);
    etudiant.solde += reservation.prix_total;
    await etudiant.save();

    await Transaction.create({
      id_etudiant:      etudiant._id,
      id_reservation:   reservation._id,
      montant:          reservation.prix_total,
      type:             'remboursement',
      description:      'Annulation de réservation',
      solde_apres:      etudiant.solde,
      date_transaction: new Date(),
    });

    res.json({ message: 'Réservation annulée et solde remboursé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const validerQR = async (req, res) => {
  try {
    const { code_unique } = req.body;

    const reservation = await Reservation.findOne({ 'qrcode.code_unique': code_unique })
      .populate('id_etudiant', 'nom prenom numero_etudiant solde')
      .populate('id_plat', 'nom prix');

    if (!reservation) return res.status(404).json({ message: 'QR Code invalide' });
    if (reservation.qrcode.utilise) return res.status(400).json({ message: 'QR Code déjà utilisé' });
    if (reservation.statut !== 'validee') return res.status(400).json({ message: 'Réservation non valide' });
    if (new Date() > reservation.qrcode.date_expiration)
      return res.status(400).json({ message: 'QR Code expiré' });

    reservation.statut = 'consommee';
    reservation.qrcode.utilise = true;
    await reservation.save();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    await TableauDeBord.findOneAndUpdate(
      { date_stat: today },
      { $inc: { nb_repas_consommes: 1 } },
      { upsert: true }
    );

    res.json({ message: 'Réservation validée ✔', reservation });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { creerReservation, getMesReservations, annulerReservation, validerQR };