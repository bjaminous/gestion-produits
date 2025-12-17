const jwt = require('jsonwebtoken');
const { User } = require('../models');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    if(!authHeader) return res.status(401).json({ message: 'Token manquant' });

    const token = authHeader.split(' ')[1];
    if(!token) return res.status(401).json({ message: 'Token manquant' });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(payload.id, { attributes: ['id','name','email','role']});
    if(!user) return res.status(401).json({ message: 'Utilisateur introuvable' });

    req.user = user;
    next();
  } catch(err) {
    console.error(err);
    return res.status(401).json({ message: 'Token invalide ou expiré' });
  }
};

const isAdmin = (req, res, next) => {
  if(req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ message: 'Accès refusé (admin requis)' });
};

module.exports = { authenticate, isAdmin };
