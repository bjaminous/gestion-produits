const { Product } = require('../models');

const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, inStock } = req.body;
    if(!name || price == null) return res.status(400).json({ message: 'name et price requis' });

    const product = await Product.create({
      name, description, price, category, inStock: inStock ?? true, userId: req.user.id
    });
    res.status(201).json(product);
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const listProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};


const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if(!product) return res.status(404).json({ message: 'Produit non trouvé' });
    // Autoriser uniquement le créateur ou admin
    if(product.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Non autorisé' });
    }
    await product.update(req.body);
    res.json(product);
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if(!product) return res.status(404).json({ message: 'Produit non trouvé' });
    if(product.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Non autorisé' });
    }
    await product.destroy();
    res.json({ message: 'Produit supprimé' });
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

module.exports = { createProduct, listProducts, updateProduct, deleteProduct };
