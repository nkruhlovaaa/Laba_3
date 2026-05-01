const express = require('express');
const { connectDB } = require('./config/database'); // 1. Додано імпорт конфігурації БД
const contentRoutes = require('./routes/contentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = 3000;

// 2. Ініціалізація підключення до БД та синхронізація моделей (міграція)
connectDB(); 

app.use(express.json());

// Підключаємо маршрути
app.use('/api/contents', contentRoutes);

// Глобальний обробник помилок (ЛР-3: тепер з timestamp, status, message, path)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
  console.log(`Тестуй API тут: http://localhost:${PORT}/api/contents`);
});