const { DataTypes } = require('sequelize')

const db = require('../db/conn')

const Veiculo = db.define('veiculo', {
    codVeiculo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(30),
        allowNull: false
    },

    marca: {
        type: DataTypes.STRING(30),
        allowNull: false
    },

    categoria: {
        type: DataTypes.STRING(40),
        allowNull: false
    },

    ano: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    precoFab: {
        type: DataTypes.FLOAT,
        allowNull: false
    },

    precoVenda: {
    type: DataTypes.FLOAT,
    allowNull: false
}

}, {
    timestamps: false

})

module.exports = Veiculo;