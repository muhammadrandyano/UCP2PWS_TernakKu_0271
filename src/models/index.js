const User = require('./User.model');
const Hewan = require('./Hewan.model');

// Relasi User dan Hewan
User.hasMany(Hewan, {
  foreignKey: 'userId',
  as: 'hewan'
});

Hewan.belongsTo(User, {
  foreignKey: 'userId',
  as: 'pemilik'
});

module.exports = {
  User,
  Hewan
};