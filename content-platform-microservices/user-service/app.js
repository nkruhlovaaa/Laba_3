const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`🚀 User Service запущено на http://localhost:${PORT}`);
});