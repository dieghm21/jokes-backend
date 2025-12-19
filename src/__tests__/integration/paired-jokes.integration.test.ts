import request from 'supertest';
import app from '../../index';

describe('Integration Tests - Paired Jokes Routes', () => {
  describe('GET /jokes/paired', () => {
    it('debería retornar 5 pares de chistes por defecto', async () => {
      const response = await request(app)
        .get('/jokes/paired')
        .expect(200);

      expect(response.body).toHaveProperty('total');
      expect(response.body).toHaveProperty('jokes');
      expect(response.body.total).toBe(5);
      expect(Array.isArray(response.body.jokes)).toBe(true);
      expect(response.body.jokes).toHaveLength(5);

      // Verificar estructura de cada par
      response.body.jokes.forEach((pair: any) => {
        expect(pair).toHaveProperty('chuck');
        expect(pair).toHaveProperty('dad');
        expect(pair).toHaveProperty('combinado');
        expect(typeof pair.chuck).toBe('string');
        expect(typeof pair.dad).toBe('string');
        expect(typeof pair.combinado).toBe('string');
        expect(pair.chuck.length).toBeGreaterThan(0);
        expect(pair.dad.length).toBeGreaterThan(0);
        expect(pair.combinado.length).toBeGreaterThan(0);
      });
    }, 30000); // 30 segundos timeout para APIs externas

    it('debería retornar el número especificado de pares', async () => {
      const count = 3;
      const response = await request(app)
        .get(`/jokes/paired?count=${count}`)
        .expect(200);

      expect(response.body.total).toBe(count);
      expect(response.body.jokes).toHaveLength(count);
    }, 30000);

    it('debería retornar error con count inválido (mayor a 10)', async () => {
      const response = await request(app)
        .get('/jokes/paired?count=15')
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toContain('entre 1 y 10');
    });

    it('debería retornar error con count inválido (menor a 1)', async () => {
      const response = await request(app)
        .get('/jokes/paired?count=0')
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    it('debería retornar error con count no numérico', async () => {
      const response = await request(app)
        .get('/jokes/paired?count=abc')
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });
});
