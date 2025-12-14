const request = require('supertest');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('../utils/database');
const Sweet = require('../models/Sweet');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const jwt = require('jsonwebtoken');

let app;
let adminToken;
let userToken;

beforeAll(async () => {
  process.env.MONGODB_URI = 'mongodb://localhost:27017/sweet-shop-test';
  process.env.JWT_SECRET = 'test-secret-key';
  
  await connectDB();
  
  const express = require('express');
  app = express();
  app.use(express.json());
  
  const sweetsRouter = require('../routes/sweetsRoutes');
  const inventoryRouter = require('../routes/inventoryRoutes');
  app.use('/api/sweets', sweetsRouter);
  app.use('/api/inventory', inventoryRouter);

  // Create test users
  const adminUser = await User.create({
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
  });

  const normalUser = await User.create({
    username: 'user',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
  });

  adminToken = jwt.sign(
    { userId: adminUser._id, email: adminUser.email, role: adminUser.role },
    'test-secret-key',
    { expiresIn: '30d' }
  );

  userToken = jwt.sign(
    { userId: normalUser._id, email: normalUser.email, role: normalUser.role },
    'test-secret-key',
    { expiresIn: '30d' }
  );
});

afterAll(async () => {
  await Sweet.deleteMany({});
  await User.deleteMany({});
  await disconnectDB();
});

afterEach(async () => {
  await Sweet.deleteMany({});
});

describe('Sweets Endpoints', () => {
  describe('GET /api/sweets', () => {
    it('should get all sweets', async () => {
      await Sweet.create([
        {
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 500,
          quantity: 10,
        },
        {
          name: 'Candy',
          category: 'Candy',
          price: 100,
          quantity: 50,
        },
      ]);

      const res = await request(app).get('/api/sweets');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBe(2);
      expect(res.body.pagination).toHaveProperty('page');
      expect(res.body.pagination).toHaveProperty('total');
    });

    it('should handle pagination', async () => {
      await Sweet.create(
        Array(15)
          .fill(null)
          .map((_, i) => ({
            name: `Sweet ${i}`,
            category: 'Candy',
            price: 100,
            quantity: 50,
          }))
      );

      const res = await request(app).get('/api/sweets?page=1&limit=10');

      expect(res.status).toBe(200);
      expect(res.body.data.length).toBe(10);
      expect(res.body.pagination.total).toBe(15);
      expect(res.body.pagination.pages).toBe(2);
    });
  });

  describe('GET /api/sweets/search', () => {
    beforeEach(async () => {
      await Sweet.create([
        {
          name: 'Chocolate Cake',
          category: 'Cake',
          price: 500,
          quantity: 10,
        },
        {
          name: 'Vanilla Cake',
          category: 'Cake',
          price: 400,
          quantity: 20,
        },
        {
          name: 'Dark Chocolate',
          category: 'Chocolate',
          price: 200,
          quantity: 30,
        },
      ]);
    });

    it('should search sweets by name', async () => {
      const res = await request(app).get('/api/sweets/search?name=Chocolate');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.count).toBe(2);
    });

    it('should search sweets by category', async () => {
      const res = await request(app).get('/api/sweets/search?category=Cake');

      expect(res.status).toBe(200);
      expect(res.body.count).toBe(2);
    });

    it('should search sweets by price range', async () => {
      const res = await request(app).get('/api/sweets/search?minPrice=300&maxPrice=500');

      expect(res.status).toBe(200);
      expect(res.body.count).toBe(2);
    });
  });

  describe('POST /api/sweets', () => {
    it('should create a sweet (admin only)', async () => {
      const res = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'New Cake',
          category: 'Cake',
          price: 600,
          quantity: 15,
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('New Cake');
    });

    it('should not allow non-admin to create sweet', async () => {
      const res = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'New Cake',
          category: 'Cake',
          price: 600,
          quantity: 15,
        });

      expect(res.status).toBe(403);
      expect(res.body.success).toBe(false);
    });

    it('should fail without authentication', async () => {
      const res = await request(app)
        .post('/api/sweets')
        .send({
          name: 'New Cake',
          category: 'Cake',
          price: 600,
          quantity: 15,
        });

      expect(res.status).toBe(401);
    });
  });

  describe('PUT /api/sweets/:id', () => {
    it('should update a sweet (admin only)', async () => {
      const sweet = await Sweet.create({
        name: 'Original Cake',
        category: 'Cake',
        price: 500,
        quantity: 10,
      });

      const res = await request(app)
        .put(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          price: 600,
          quantity: 20,
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.price).toBe(600);
      expect(res.body.data.quantity).toBe(20);
    });

    it('should not allow non-admin to update sweet', async () => {
      const sweet = await Sweet.create({
        name: 'Original Cake',
        category: 'Cake',
        price: 500,
        quantity: 10,
      });

      const res = await request(app)
        .put(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          price: 600,
        });

      expect(res.status).toBe(403);
    });
  });

  describe('DELETE /api/sweets/:id', () => {
    it('should delete a sweet (admin only)', async () => {
      const sweet = await Sweet.create({
        name: 'To Delete',
        category: 'Cake',
        price: 500,
        quantity: 10,
      });

      const res = await request(app)
        .delete(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      const deleted = await Sweet.findById(sweet._id);
      expect(deleted).toBeNull();
    });

    it('should not allow non-admin to delete sweet', async () => {
      const sweet = await Sweet.create({
        name: 'To Delete',
        category: 'Cake',
        price: 500,
        quantity: 10,
      });

      const res = await request(app)
        .delete(`/api/sweets/${sweet._id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.status).toBe(403);
    });
  });
});

describe('Inventory Endpoints', () => {
  describe('POST /api/inventory/:id/purchase', () => {
    it('should purchase a sweet successfully', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate',
        category: 'Chocolate',
        price: 200,
        quantity: 50,
      });

      const res = await request(app)
        .post(`/api/inventory/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 10 });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.remainingQuantity).toBe(40);

      const updated = await Sweet.findById(sweet._id);
      expect(updated.quantity).toBe(40);
    });

    it('should fail if insufficient quantity', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate',
        category: 'Chocolate',
        price: 200,
        quantity: 5,
      });

      const res = await request(app)
        .post(`/api/inventory/${sweet._id}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 10 });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should require authentication', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate',
        category: 'Chocolate',
        price: 200,
        quantity: 50,
      });

      const res = await request(app)
        .post(`/api/inventory/${sweet._id}/purchase`)
        .send({ quantity: 10 });

      expect(res.status).toBe(401);
    });
  });

  describe('POST /api/inventory/:id/restock', () => {
    it('should restock a sweet (admin only)', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate',
        category: 'Chocolate',
        price: 200,
        quantity: 10,
      });

      const res = await request(app)
        .post(`/api/inventory/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ quantity: 20 });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.totalQuantity).toBe(30);

      const updated = await Sweet.findById(sweet._id);
      expect(updated.quantity).toBe(30);
    });

    it('should not allow non-admin to restock', async () => {
      const sweet = await Sweet.create({
        name: 'Chocolate',
        category: 'Chocolate',
        price: 200,
        quantity: 10,
      });

      const res = await request(app)
        .post(`/api/inventory/${sweet._id}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ quantity: 20 });

      expect(res.status).toBe(403);
    });
  });
});
