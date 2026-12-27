const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Hewan = sequelize.define('Hewan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  jenis: {
    type: DataTypes.STRING,
    allowNull: false
  },
  umur: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  harga: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('tersedia', 'terjual'),
    defaultValue: 'tersedia'
  }
});

module.exports = Hewan;