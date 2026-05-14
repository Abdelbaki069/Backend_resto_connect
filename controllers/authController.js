const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/User');


const inscrire = async (req, res) => {
  try {
    const { nom, prenom, email, mot_de_passe, role, numero_etudiant } = req.body;

    const existeDeja = await Utilisateur.findOne({ email });
    if (existeDeja) {
      return res.status(400).json({ message: 'Email déjà utilisé' });
    }

    const sel = await bcrypt.genSalt(10);
    const motDePasseHache = await bcrypt.hash(mot_de_passe, sel);

    const utilisateur = await Utilisateur.create({
      nom,
      prenom,
      email,
      mot_de_passe: motDePasseHache,
      role: role || 'etudiant',
      numero_etudiant: numero_etudiant || null,
      solde: 0,
    });

    const token = jwt.sign(
      { id: utilisateur._id, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      utilisateur: {
        id:              utilisateur._id,
        nom:             utilisateur.nom,
        prenom:          utilisateur.prenom,
        email:           utilisateur.email,
        role:            utilisateur.role,
        numero_etudiant: utilisateur.numero_etudiant,
        solde:           utilisateur.solde,
      }
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const connecter = async (req, res) => {
  try {
    const { email, mot_de_passe } = req.body;

    const utilisateur = await Utilisateur.findOne({ email });
    if (!utilisateur) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }

    const motDePasseValide = await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe);
    if (!motDePasseValide) {
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    }

    const token = jwt.sign(
      { id: utilisateur._id, role: utilisateur.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      utilisateur: {
        id:              utilisateur._id,
        nom:             utilisateur.nom,
        prenom:          utilisateur.prenom,
        email:           utilisateur.email,
        role:            utilisateur.role,
        numero_etudiant: utilisateur.numero_etudiant,
        solde:           utilisateur.solde,
      }
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { inscrire, connecter };