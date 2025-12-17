const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Product', {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.DECIMAL(10,2), allowNull: false, defaultValue: 0.00 },
    category: { type: DataTypes.STRING, allowNull: true },
    inStock: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, {
    tableName: 'products',
    timestamps: true
  });
};
