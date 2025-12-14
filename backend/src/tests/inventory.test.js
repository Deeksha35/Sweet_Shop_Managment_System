const request = require('supertest');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('../utils/database');
const Sweet = require('../models/Sweet');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

let app;
let userToken;
let adminToken;
let testUser;
let adminUser;
let testSweet;

beforeAll(async () => {
  process.env.MONGODB_URI = 'mongodb://localhost:27017/sweet-shop-test';
  process.env.JWT_SECRET = 'test-secret-key';
  
  await connectDB();
  
  const express = require('express');
  app = express();
  app.use(express.json());
  
  const inventoryRouter = require('../routes/inventoryRoutes');
  app.use('/api/inventory', inventoryRouter);

  // Create test users
  testUser = await User.create({
    username: 'testuser',
    email: 'testuser@test.com',
    password: 'test123',
    role: 'user',
  });

  adminUser = await User.create({
    username: 'admin',
    email: 'admin@test.com',
    password: 'admin123',
    role: 'admin',
  });

  // Generate tokens
  userToken = jwt.sign(
    { userId: testUser._id, email: testUser.email, role: 'user' },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  adminToken = jwt.sign(
    { userId: adminUser._id, email: adminUser.email, role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );

  // Create test sweet
  testSweet = await Sweet.create({
    name: 'Test Sweet',
    category: 'Chocolate',
    price: 100,
    quantity: 50,
  });
});

afterAll(async () => {
  await User.deleteMany({});
  await Sweet.deleteMany({});
  await disconnectDB();
});

describe('Inventory Endpoints', () => {
  describe('POST /api/inventory/:id/purchase', () => {
    beforeEach(async () => {
      testSweet.quantity = 50;
      await testSweet.save();
    });

    it('should purchase a sweet successfully', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5,
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.quantityPurchased).toBe(5);
      expect(res.body.data.remainingQuantity).toBe(45);

      // Verify in database
      const updated = await Sweet.findById(testSweet._id);
      expect(updated.quantity).toBe(45);
    });

    it('should fail if insufficient quantity', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 100,
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('Insufficient quantity');
    });

    it('should fail without authentication', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/purchase`)
        .send({
          quantity: 5,
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('should fail with invalid quantity', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 0,
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail for non-existent sweet', async () => {
      const fakeId = new mongoose.Types.ObjectId();

      const res = await request(app)
        .post(`/api/inventory/${fakeId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5,
        });

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe('POST /api/inventory/:id/restock (Admin only)', () => {
    beforeEach(async () => {
      testSweet.quantity = 50;
      await testSweet.save();
    });

    it('should restock a sweet successfully', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 30,
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.quantityAdded).toBe(30);
      expect(res.body.data.totalQuantity).toBe(80);

      // Verify in database
      const updated = await Sweet.findById(testSweet._id);
      expect(updated.quantity).toBe(80);
    });

    it('should fail for non-admin users', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 30,
        });

      expect(res.status).toBe(403);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('Admin');
    });

    it('should fail without authentication', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/restock`)
        .send({
          quantity: 30,
        });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('should fail with invalid quantity', async () => {
      const res = await request(app)
        .post(`/api/inventory/${testSweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: -10,
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail for non-existent sweet', async () => {
      const fakeId = new mongoose.Types.ObjectId();

      const res = await request(app)
        .post(`/api/inventory/${fakeId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 30,
        });

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });
});
