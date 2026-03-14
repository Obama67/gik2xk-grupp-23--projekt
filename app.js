const express = require('express');
const sequelize = require('./db');
const app = express();
const PORT = 3000;
const cors = require('cors');

app.use(express.json());
app.use(cors());

// Importera alla modeller
const User = require('./models/user');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const CartRow = require('./models/CartRow');
const Rating = require('./models/Rating');

const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const cartRoutes = require('./routes/cartRoutes');

app.get('/', (req, res) => {
    res.send('Välkommen till vår Webbshop!');
});

app.use('/products', productRoutes);
app.use('/users', userRoutes);
app.use('/cart', cartRoutes);


// En användare har många varukorgar (en aktiv, flera historiska), en varukorg tillhör en användare
User.hasMany(Cart);
Cart.belongsTo(User);

// En produkt har många betyg, ett betyg tillhör en specifik produkt
Product.hasMany(Rating);
Rating.belongsTo(Product);

// Många-till-många: Varukorgar och Produkter kopplas ihop via CartRow
Cart.belongsToMany(Product, { through: CartRow });
Product.belongsToMany(Cart, { through: CartRow });

// -----------------------------

// Testa databasuppkopplingen och synka
sequelize.authenticate()
    .then(() => {
        console.log('Databasuppkopplingen lyckades');
        // return sequelize.sync(); // Byt till raden under tillfälligt för att tvinga omstrukturering
        return sequelize.sync({ alter: true }); // Uppdaterar databasen med våra nya tabeller
    })
    .catch((error) => {
        console.error('Kunde inte ansluta till databasen:', error);
    });

app.listen(PORT, () => {
    console.log(`Servern är igång och lyssnar på http://localhost:${PORT}`); 
});