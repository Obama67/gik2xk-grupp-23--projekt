const { DataTypes } = require('sequelize');
const sequelize = require('../db'); // Hoppa ut ett steg för att hitta db.js

const User = sequelize.define('user', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    first_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true // E-posten måste vara unik
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    underscored: true 
});

module.exports = User;