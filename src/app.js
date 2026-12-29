
const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, 'public')));

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
// Home API
app.get('/api', (req, res) => {
  res.json({
    message: 'Hello from cicd-practice12!',
    version: process.env.APP_VERSION || 'dev',
  });
});

// Health Check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
  });
});

// Addition API
app.get('/api/add', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).json({
      error: 'a and b must be numbers',
    });
  }

  res.json({ result: a + b });
});

module.exports = app;
