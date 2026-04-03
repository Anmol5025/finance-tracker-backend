const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const User = require('../src/models/User');
const FinancialRecord = require('../src/models/FinancialRecord');

describe('Financial Records Tests', () => {
  let adminToken;
  let analystToken;
  let viewerToken;

  beforeAll(async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/finance-test';
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
    }

    const adminRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin'
      });
    
    if (!adminRes.body.data) {
      console.error('Admin registration failed:', adminRes.body);
    }
    adminToken = adminRes.body.data?.token;

    const analystRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Analyst User',
        email: 'analyst@example.com',
        password: 'password123',
        role: 'analyst'
      });
    
    if (!analystRes.body.data) {
      console.error('Analyst registration failed:', analystRes.body);
    }
    analystToken = analystRes.body.data?.token;

    const viewerRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Viewer User',
        email: 'viewer@example.com',
        password: 'password123',
        role: 'viewer'
      });
    
    if (!viewerRes.body.data) {
      console.error('Viewer registration failed:', viewerRes.body);
    }
    viewerToken = viewerRes.body.data?.token;
  });

  afterAll(async () => {
    await User.deleteMany({});
    await FinancialRecord.deleteMany({});
    await mongoose.connection.close();
  });

  afterEach(async () => {
    await FinancialRecord.deleteMany({});
  });

  describe('POST /api/records', () => {
    it('should allow admin to create record', async () => {
      const res = await request(app)
        .post('/api/records')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          amount: 1000,
          type: 'income',
          category: 'Salary',
          date: new Date(),
          notes: 'Monthly salary'
        });

      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('amount', 1000);
    });

    it('should not allow analyst to create record', async () => {
      const res = await request(app)
        .post('/api/records')
        .set('Authorization', `Bearer ${analystToken}`)
        .send({
          amount: 1000,
          type: 'income',
          category: 'Salary'
        });

      expect(res.statusCode).toBe(403);
    });
  });

  describe('GET /api/records/dashboard', () => {
    it('should allow viewer to access dashboard', async () => {
      const res = await request(app)
        .get('/api/records/dashboard')
        .set('Authorization', `Bearer ${viewerToken}`);

      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('totalIncome');
      expect(res.body.data).toHaveProperty('totalExpense');
      expect(res.body.data).toHaveProperty('netBalance');
    });
  });
});
