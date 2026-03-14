const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const CartRow = sequelize.define('cart_row', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    amount: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        defaultValue: 1
    }
}, {
    underscored: true,
    freezeTableName: true // Tvingar Sequelize att kalla tabellen exakt 'cart_row'
});

module.exports = CartRow;