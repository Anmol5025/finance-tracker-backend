const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');
const { generalLimiter } = require('./middleware/rateLimiter');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const recordRoutes = require('./routes/recordRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(generalLimiter);

app.get('/', (req, res) => {
  res.status(200).json({ 
    success: true, 
    message: 'Finance Dashboard API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      records: '/api/records',
      users: '/api/users'
    },
    documentation: 'See API_DOCUMENTATION.md'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/records', recordRoutes);

app.use(errorHandler);

module.exports = app;
