import request from 'supertest';
import app from '../../index';

describe('Integration Tests - Math Routes', () => {
  describe('GET /math/lcm', () => {
    it('debería calcular el MCM correctamente', async () => {
      const response = await request(app)
        .get('/math/lcm?numbers=12,18,24')
        .expect(200);

      expect(response.body).toEqual({
        numbers: [12, 18, 24],
        lcm: 72
      });
    });

    it('debería calcular el MCM de dos números', async () => {
      const response = await request(app)
        .get('/math/lcm?numbers=4,6')
        .expect(200);

      expect(response.body).toEqual({
        numbers: [4, 6],
        lcm: 12
      });
    });

    it('debería retornar error sin parámetro numbers', async () => {
      const response = await request(app)
        .get('/math/lcm')
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /math/increment', () => {
    it('debería incrementar un número correctamente', async () => {
      const response = await request(app)
        .get('/math/increment?number=42')
        .expect(200);

      expect(response.body).toEqual({
        original: 42,
        result: 43
      });
    });

    it('debería incrementar cero', async () => {
      const response = await request(app)
        .get('/math/increment?number=0')
        .expect(200);

      expect(response.body).toEqual({
        original: 0,
        result: 1
      });
    });

    it('debería retornar error sin parámetro number', async () => {
      const response = await request(app)
        .get('/math/increment')
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });
});
