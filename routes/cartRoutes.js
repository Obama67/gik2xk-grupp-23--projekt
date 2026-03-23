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

// Uppdatera antal för en specifik produkt i varukorgen (PUT)
router.put('/updateProduct', async (req, res) => {
    try {
        const { cartId, productId, amount } = req.body;
        // Hitta rätt rad i kopplingstabellen
        const cartRow = await CartRow.findOne({ where: { cartId, productId } });
        if (cartRow) {
            cartRow.amount = amount;
            await cartRow.save();
            res.json({ message: 'Antal uppdaterat!', cartRow });
        } else {
            res.status(404).json({ error: 'Produkten hittades inte i varukorgen' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte uppdatera antalet' });
    }
});

// Ta bort en produkt från varukorgen (DELETE)
router.delete('/removeProduct', async (req, res) => {
    try {
        const { cartId, productId } = req.body;
        // Hitta och radera raden i kopplingstabellen
        const cartRow = await CartRow.findOne({ where: { cartId, productId } });
        if (cartRow) {
            await cartRow.destroy();
            res.json({ message: 'Produkten borttagen från varukorgen!' });
        } else {
            res.status(404).json({ error: 'Produkten hittades inte i varukorgen' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte ta bort produkten' });
    }
});

module.exports = router;