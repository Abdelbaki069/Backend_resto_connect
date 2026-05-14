const mongoose = require('mongoose');

const platSchema = new mongoose.Schema({
  nom:            { type: String, required: true, maxLength: 150 },
  description:    { type: String },
  photo:          { type: String, maxLength: 500 },
  prix:           { type: Number },
  categorie:      { type: String },
  est_disponible: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Plat', platSchema, 'plats');