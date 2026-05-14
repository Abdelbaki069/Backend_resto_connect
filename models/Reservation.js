const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  id_etudiant:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  id_plat:          { type: mongoose.Schema.Types.ObjectId, ref: 'Plat', required: true },
  date_reservation: { type: Date, required: true },
    statut:           { type: String, enum: ['en_attente', 'validee', 'annulee', 'consommee', 'expiree'], required: true, default: 'en_attente' },

  qrcode: {
    code_unique:     { type: String },
    date_expiration: { type: Date },
    utilise:         { type: Boolean, default: false },
  },

}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema, 'reservations');