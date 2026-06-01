const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database'); // Твій DatabaseConnector з діаграми

const Content = sequelize.define('Content', {
  // Поля моделі згідно з твоєю UML-діаграмою
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false // заголовок обов'язковий [cite: 204]
  },
  text: {
    type: DataTypes.TEXT,
    allowNull: false // текст обов'язковий [cite: 204]
  },
  creationDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW // автоматичне встановлення дати [cite: 226]
  },
  status: {
    type: DataTypes.ENUM('DRAFT', 'MODERATION', 'PUBLISHED'),
    defaultValue: 'DRAFT' // початковий статус [cite: 227]
  },
  authorId: {
    type: DataTypes.INTEGER,
    defaultValue: 1 // зв'язок з автором [cite: 228]
  },
  categoryId: {
    type: DataTypes.INTEGER,
    defaultValue: 1 // зв'язок з категорією [cite: 229]
  }
}, {
  // Додаткові налаштування
  tableName: 'contents',
  timestamps: false // вимикаємо автоматичні createdAt/updatedAt, бо у нас є creationDate
});

module.exports = Content;