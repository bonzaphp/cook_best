const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 基础路由
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Cook Best! 🍳',
    version: '1.0.0',
    status: 'running'
  });
});

// API 路由
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🍳 Cook Best 服务器运行在端口 ${PORT}`);
  console.log(`📖 访问 http://localhost:${PORT} 开始使用`);
});

module.exports = app;