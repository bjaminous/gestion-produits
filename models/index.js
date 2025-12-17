const sequelize = require('../config/database');

const User = require('./user')(sequelize);
const Product = require('./product')(sequelize);

// associations (par ex. user crée product)
User.hasMany(Product, { as: 'products', foreignKey: 'userId' });
Product.belongsTo(User, { as: 'owner', foreignKey: 'userId' });

module.exports = {
  sequelize,
  User,
  Product
};
