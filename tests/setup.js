require('dotenv').config({ path: '.env.test' });

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret-key';
process.env.JWT_EXPIRE = process.env.JWT_EXPIRE || '7d';
process.env.MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance-test';
