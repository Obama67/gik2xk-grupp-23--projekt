const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const CartRow = require('../models/CartRow');
const Product = require('../models/Product');

// Lägg till en produkt i varukorgen
router.post('/addProduct', async (req, res) => {
    try {
        // Hämtar data som skickas in via body
        const { userId, productId, amount } = req.body;

        // Steg 1: Hitta en obetald varukorg för användaren, eller skapa en ny
        const [cart, created] = await Cart.findOrCreate({
            where: { 
                userId: userId, 
                payed: false // Vi vill bara ha den aktiva varukorgen, inte gamla kvitton
            }
        });

        // Steg 2: Kolla om produkten redan finns i just denna varukorg
        let cartRow = await CartRow.findOne({
            where: { 
                cartId: cart.id, 
                productId: productId 
            }
        });

        if (cartRow) {
            // Om den redan fanns, öka antalet
            cartRow.amount += (amount || 1);
            await cartRow.save();
        } else {
            // Om den inte fanns, skapa en ny koppling
            cartRow = await CartRow.create({
                cartId: cart.id,
                productId: productId,
                amount: amount || 1
            });
        }

        res.status(200).json({ 
            message: 'Produkten ligger nu i varukorgen!', 
            cart, 
            cartRow 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Ett fel uppstod när produkten skulle läggas i varukorgen.' });
    }
});

module.exports = router;