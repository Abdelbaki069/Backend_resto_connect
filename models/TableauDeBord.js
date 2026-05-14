const mongoose = require('mongoose');

const tableauDeBordSchema = new mongoose.Schema({
  date_stat:           { type: Date, required: true, unique: true },
  nb_etudiants:        { type: Number, default: 0, min: 0 },
  nb_reserv_jour:      { type: Number, default: 0, min: 0 },
  nb_repas_consommes:  { type: Number, default: 0, min: 0 },
  periode_stats_debut: { type: Date },
  periode_stats_fin:   { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('TableauDeBord', tableauDeBordSchema, 'tableau_de_bord');