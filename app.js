const express = require('express');
const contentRoutes = require('./routes/contentRoutes');

const app = express();

app.use(express.json());

// Підключаємо маршрути для контенту
app.use('/api/content', contentRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Content Service запущено на http://localhost:${PORT}`);
});