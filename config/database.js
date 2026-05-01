const { Sequelize } = require('sequelize');

// Використовуємо SQLite — це найшвидший спосіб виконати лабу, 
// бо БД зберігатиметься просто у файлі в папці проєкту.
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    // sync() автоматично створить таблиці на основі твоїх моделей (міграція) [cite: 390]
    await sequelize.sync({ alter: true });
    console.log('База даних підключена та синхронізована.');
  } catch (error) {
    console.error('Помилка підключення до БД:', error);
  }
};

module.exports = { sequelize, connectDB };