const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use(cors());
app.use(express.json());

// Проксі для Content Service
app.use('/api/content', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: { '^/api/content': '/api/content' }
}));

// Проксі для User Service
app.use('/api/users', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  pathRewrite: { '^/api/users': '/api/users' }
}));

// Головна сторінка
app.get('/', (req, res) => {
  res.json({
    message: "✅ API Gateway працює!",
    services: {
      content: "http://localhost:3001/api/content",
      users: "http://localhost:3002/api/users"
    }
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 API Gateway запущено на http://localhost:${PORT}`);
  console.log(`   Content Service → http://localhost:3001`);
  console.log(`   User Service    → http://localhost:3002`);
});