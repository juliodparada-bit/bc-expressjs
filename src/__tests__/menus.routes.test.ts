import { existsSync } from 'node:fs';
import request from 'supertest';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { app } from '../app';
import { UserModel } from '../models/user.model';
import { MenuModel } from '../models/menu.model';

let mongod: MongoMemoryServer;
let userToken: string;
let adminToken: string;

const menuPayload = {
  name: 'Ceviche de camarón',
  sku: 'CAT-ENT-001',
  description: 'Camarón fresco',
  category: 'entrada',
  price: 18500,
  portions: 40,
};

async function login(email: string, password: string): Promise<string> {
  const res = await request(app).post('/api/v1/auth/login').send({ email, password });
  return res.body.accessToken as string;
}

describe('Menus Routes — Integration Tests', () => {
  beforeAll(async () => {
    mongod = await MongoMemoryServer.create(
      existsSync('/usr/bin/mongod') ? { binary: { systemBinary: '/usr/bin/mongod' } } : {},
    );
    await mongoose.connect(mongod.getUri());
  });

  beforeEach(async () => {
    await UserModel.deleteMany({});
    await MenuModel.deleteMany({});

    await request(app)
      .post('/api/v1/auth/register')
      .send({ name: 'User', email: 'user@test.com', password: 'Password1!' });
    userToken = await login('user@test.com', 'Password1!');

    await UserModel.create({
      name: 'Admin',
      email: 'admin@test.com',
      password: await bcrypt.hash('Password1!', 4),
      role: 'admin',
    });
    adminToken = await login('admin@test.com', 'Password1!');
  });

  afterAll(async () => {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
  });

  describe('GET /api/v1/health', () => {
    it('should return 200', async () => {
      const res = await request(app).get('/api/v1/health');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('ok');
    });
  });

  describe('Auth routes', () => {
    it('should return 409 when email already exists', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ name: 'User', email: 'user@test.com', password: 'Password1!' });
      expect(res.status).toBe(409);
    });

    it('should return 422 on invalid register payload', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ name: 'x', email: 'no-email', password: 'short' });
      expect(res.status).toBe(422);
    });

    it('should return 422 on invalid login payload', async () => {
      const res = await request(app).post('/api/v1/auth/login').send({ email: 'bad' });
      expect(res.status).toBe(422);
    });

    it('should return 401 on wrong password', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: 'user@test.com', password: 'WrongPass1!' });
      expect(res.status).toBe(401);
    });

    it('should return 200 on GET /me with token', async () => {
      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(200);
      expect(res.body.data.email).toBe('user@test.com');
    });
  });

  describe('GET /api/v1/menus', () => {
    it('should return 200 and empty array initially', async () => {
      const res = await request(app).get('/api/v1/menus');
      expect(res.status).toBe(200);
      expect(res.body.data).toEqual([]);
    });
  });

  describe('POST /api/v1/menus', () => {
    it('should return 201 with valid data and token', async () => {
      const res = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      expect(res.status).toBe(201);
      expect(res.body.data.sku).toBe('CAT-ENT-001');
    });

    it('should return 401 without token', async () => {
      const res = await request(app).post('/api/v1/menus').send(menuPayload);
      expect(res.status).toBe(401);
    });

    it('should return 422 with invalid data', async () => {
      const res = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ name: 'x' });
      expect(res.status).toBe(422);
    });

    it('should return 401 with invalid token', async () => {
      const res = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', 'Bearer not-a-token')
        .send(menuPayload);
      expect(res.status).toBe(401);
    });

    it('should return 409 when SKU already exists', async () => {
      await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      const res = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      expect(res.status).toBe(409);
    });
  });

  describe('GET /api/v1/menus/:id', () => {
    it('should return 200 with existing menu', async () => {
      const created = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      const id = created.body.data._id as string;
      const res = await request(app).get(`/api/v1/menus/${id}`);
      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe('Ceviche de camarón');
    });

    it('should return 404 with non-existent ID', async () => {
      const res = await request(app).get('/api/v1/menus/aaaaaaaaaaaaaaaaaaaaaaaa');
      expect(res.status).toBe(404);
    });

    it('should return 422 with invalid MongoDB ID', async () => {
      const res = await request(app).get('/api/v1/menus/not-an-id');
      expect(res.status).toBe(422);
    });
  });

  describe('PUT /api/v1/menus/:id', () => {
    it('should return 200 when owner updates', async () => {
      const created = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      const id = created.body.data._id as string;
      const res = await request(app)
        .put(`/api/v1/menus/${id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ price: 19000 });
      expect(res.status).toBe(200);
      expect(res.body.data.price).toBe(19000);
    });

    it('should return 403 when non-owner tries to update', async () => {
      const created = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      const id = created.body.data._id as string;
      const other = await request(app)
        .post('/api/v1/auth/register')
        .send({ name: 'Other', email: 'other@test.com', password: 'Password1!' });
      expect(other.status).toBe(201);
      const otherToken = await login('other@test.com', 'Password1!');
      const res = await request(app)
        .put(`/api/v1/menus/${id}`)
        .set('Authorization', `Bearer ${otherToken}`)
        .send({ price: 21000 });
      expect(res.status).toBe(403);
    });
  });

  describe('DELETE /api/v1/menus/:id', () => {
    it('should return 204 when admin deletes', async () => {
      const created = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      const id = created.body.data._id as string;
      const res = await request(app)
        .delete(`/api/v1/menus/${id}`)
        .set('Authorization', `Bearer ${adminToken}`);
      expect(res.status).toBe(204);
    });

    it('should return 403 when non-admin tries to delete', async () => {
      const created = await request(app)
        .post('/api/v1/menus')
        .set('Authorization', `Bearer ${userToken}`)
        .send(menuPayload);
      const id = created.body.data._id as string;
      const res = await request(app)
        .delete(`/api/v1/menus/${id}`)
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(403);
    });
  });
});

export {};
