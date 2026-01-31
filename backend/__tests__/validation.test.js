import request from 'supertest';
import express from 'express';
import { validateContactInput } from '../src/middleware/validation.js';

const app = express();
app.use(express.json());

// Mock route for testing
app.post('/test', validateContactInput, (req, res) => {
  res.json({ success: true, data: req.body });
});

app.patch('/test/:id', validateContactInput, (req, res) => {
  res.json({ success: true, data: req.body });
});

describe('Validation Middleware', () => {
  describe('POST /test - Create validation', () => {
    it('should require name field', async () => {
      const response = await request(app)
        .post('/test')
        .send({
          email: 'test@example.com',
          phone: '1234567890'
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.errors).toHaveProperty('name');
    });

    it('should require valid email', async () => {
      const response = await request(app)
        .post('/test')
        .send({
          name: 'Test User',
          email: 'invalid-email',
          phone: '1234567890'
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toHaveProperty('email');
    });

    it('should require phone with minimum 10 digits', async () => {
      const response = await request(app)
        .post('/test')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          phone: '12345'
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toHaveProperty('phone');
    });

    it('should accept valid contact data', async () => {
      const response = await request(app)
        .post('/test')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          phone: '1234567890',
          company: 'Test Company'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should accept phone with formatting', async () => {
      const response = await request(app)
        .post('/test')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          phone: '+1 (555) 123-4567'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should validate empty name', async () => {
      const response = await request(app)
        .post('/test')
        .send({
          name: '   ',
          email: 'test@example.com',
          phone: '1234567890'
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toHaveProperty('name');
    });
  });

  describe('PATCH /test/:id - Partial update validation', () => {
    it('should allow partial updates without required fields', async () => {
      const response = await request(app)
        .patch('/test/123')
        .send({
          name: 'Updated Name'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should validate email if provided in PATCH', async () => {
      const response = await request(app)
        .patch('/test/123')
        .send({
          email: 'invalid'
        });

      expect(response.status).toBe(400);
      expect(response.body.errors).toHaveProperty('email');
    });

    it('should allow valid email in PATCH', async () => {
      const response = await request(app)
        .patch('/test/123')
        .send({
          email: 'valid@example.com'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });
});
