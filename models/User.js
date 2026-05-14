const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom:             { type: String, required: true, maxLength: 80 },
  prenom:          { type: String, required: true, maxLength: 80 },
  email:           { type: String, required: true, unique: true, maxLength: 150 },
  mot_de_passe:    { type: String, required: true },
  role:            { type: String, enum: ['etudiant', 'administrateur', 'gestionnaire'], required: true },
  numero_etudiant: { type: String, sparse: true, maxLength: 30 },
  solde:           { type: Number, default: 0, min: 0 },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema, 'utilisateurs');