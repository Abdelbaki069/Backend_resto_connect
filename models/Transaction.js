const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  id_etudiant:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  id_reservation:   { type: mongoose.Schema.Types.ObjectId, ref: 'Reservation' },
  montant:          { type: Number, required: true },
  type:             { type: String, enum: ['recharge', 'debit', 'remboursement'], required: true },
  solde_apres:      { type: Number, required: true },
  date_transaction: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema, 'transactions');