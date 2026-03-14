const { Sequelize } = require('sequelize');

// Skapar en instans av Sequelize för SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './webbshop.sqlite', // Databasen kommer sparas i denna fil lokalt
  logging: false // Stänger av massor av SQL-loggar i terminalen
});

// Exportera så vi kan använda i app.js och i våra modeller
module.exports = sequelize;