const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/authMiddleware');
const { createProduct, listProducts, updateProduct, deleteProduct } = require('../controllers/productController');

// lecture publique
/**
 * @swagger
 * /api/products:
 *   get:
 *     tags: 
 *       - produits
 *     summary: Récupère une liste de produits
 *     responses:
 *       200:
 *         description: Liste des produits
 */
router.get('/', listProducts);

// création / modification / suppression protégées

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Créer un produit
 *     tags:
 *       - produits
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       description: Données du nouveau produit
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *                 format: float
 *               category:
 *                 type: string
 *               inStock:
 *                 type: boolean
 *     responses:
 *       201: 
 *         description: Produit créé avec succès
 *       401:
 *         description: Non authentifié
 *       400:
 *         description: Données invalides
 */
router.post('/', authenticate, createProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Modifier un produit existant
 *     tags:
 *       - produits
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du produit à modifier
 *     requestBody:
 *       description: Données à mettre à jour
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *                 format: float
 *               category:
 *                 type: string
 *               inStock:
 *                 type: boolean
 *     responses:
 *       200: 
 *         description: Produit modifié avec succès
 *       401:
 *         description: Non authentifié
 *       404:
 *         description: Produit non trouvé
 *       400:
 *         description: Données invalides
 */
router.put('/:id', authenticate, updateProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Supprimer un produit
 *     tags:
 *       - produits
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID du produit à supprimer
 *     responses:
 *       200: 
 *         description: Produit supprimé avec succès
 *       401:
 *         description: Non authentifié
 *       404:
 *         description: Produit non trouvé
 */
router.delete('/:id', authenticate, deleteProduct);

module.exports = router;