const express = require('express');
const router = express.Router();
const User = require('../models/user'); // Se till att namnet matchar din fil exakt (User eller user)
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// 1. CREATE - Skapa en ny användare (POST)
router.post('/', async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte skapa användaren. Kolla så e-posten är unik!' });
    }
});

// 2. READ ALL - Hämta alla användare (GET)
router.get('/', async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte hämta användare' });
    }
});

// 3. READ ONE - Hämta en specifik användare (GET)
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ error: 'Användaren hittades inte' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Något gick fel' });
    }
});

// 4. UPDATE - Ändra en användare (PUT)
router.put('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (user) {
            await user.update(req.body);
            res.json(user);
        } else {
            res.status(404).json({ error: 'Användaren hittades inte' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte uppdatera användaren' });
    }
});

// 5. DELETE - Ta bort en användare (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (user) {
            await user.destroy();
            res.json({ message: 'Användaren är borttagen' });
        } else {
            res.status(404).json({ error: 'Användaren hittades inte' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Kunde inte ta bort användaren' });
    }
});

// 6. SPECIAL - Hämta användarens senaste varukorg
router.get('/:id/getCart', async (req, res) => {
    try {
        // Leta efter den senaste varukorgen (sorterad på createdAt DESC)
        const latestCart = await Cart.findOne({
            where: { userId: req.params.id },
            order: [['createdAt', 'DESC']],
            include: [{
                model: Product,
                through: { attributes: ['amount'] } // Få med antalet från kopplingstabellen
            }]
        });

        if (latestCart) {
            res.json(latestCart);
        } else {
            res.status(404).json({ message: 'Denna användare har ingen varukorg ännu.' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Kunde inte hämta varukorgen' });
    }
});

module.exports = router;