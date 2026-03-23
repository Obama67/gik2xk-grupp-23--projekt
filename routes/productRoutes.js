const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Rating = require('../models/Rating'); // Vi behöver denna för att hämta betyg

//CREATE Skapa en ny produkt (POST)
router.post('/', async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte skapa produkten' });
    }
});

//READ ALL Hämta alla produkter (GET)
router.get('/', async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte hämta produkter' });
    }
});

// READ ONE Hämta en specifik produkt via ID (GET)
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [Rating] // Inkludera produktens samtliga betyg 
        });
        
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: 'Produkten hittades inte' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Något gick fel' });
    }
});

// UPDATE Ändra en produkt (PUT)
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (product) {
            await product.update(req.body);
            res.json(product);
        } else {
            res.status(404).json({ error: 'Produkten hittades inte' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte uppdatera produkten' });
    }
});

// DELETE Ta bort en produkt (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (product) {
            await product.destroy();
            res.json({ message: 'Produkten är borttagen' });
        } else {
            res.status(404).json({ error: 'Produkten hittades inte' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte ta bort produkten' });
    }
});

// Betygsätt en produkt (POST)
router.post('/:id/rate', async (req, res) => {
    try {
        const { rating } = req.body; 
        const productId = req.params.id;

        // Kontrollera först att produkten faktiskt finns
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ error: 'Produkten hittades inte' });
        }

        // Skapa betyget i databasen och koppla till produkten
        const newRating = await Rating.create({
            rating: rating,
            productId: productId
        });

        res.status(201).json({ message: 'Tack för ditt betyg!', newRating });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Kunde inte spara betyget' });
    }
});

module.exports = router;