import { MathController } from '../math.controller';
import { Request, Response } from 'express';

describe('MathController', () => {
  let mathController: MathController;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    mathController = new MathController();
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    
    mockRequest = {
      query: {}
    };
    
    mockResponse = {
      json: jsonMock,
      status: statusMock
    };
  });

  describe('getLCM', () => {
    it('debería calcular el MCM correctamente', async () => {
      mockRequest.query = { numbers: '12,18,24' };

      await mathController.getLCM(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        numbers: [12, 18, 24],
        lcm: 72
      });
    });

    it('debería manejar un solo número', async () => {
      mockRequest.query = { numbers: '10' };

      await mathController.getLCM(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        numbers: [10],
        lcm: 10
      });
    });

    it('debería retornar error si no se proporciona el parámetro numbers', async () => {
      mockRequest.query = {};

      await mathController.getLCM(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'Se requiere el parámetro "numbers"'
      });
    });

    it('debería retornar error con números inválidos', async () => {
      mockRequest.query = { numbers: 'abc,def' };

      await mathController.getLCM(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'Todos los valores deben ser números enteros válidos'
      });
    });

    it('debería calcular MCM de números negativos', async () => {
      mockRequest.query = { numbers: '-12,18' };

      await mathController.getLCM(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        numbers: [-12, 18],
        lcm: 36
      });
    });
  });

  describe('incrementNumber', () => {
    it('debería incrementar un número positivo', async () => {
      mockRequest.query = { number: '5' };

      await mathController.incrementNumber(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        original: 5,
        result: 6
      });
    });

    it('debería incrementar un número negativo', async () => {
      mockRequest.query = { number: '-10' };

      await mathController.incrementNumber(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        original: -10,
        result: -9
      });
    });

    it('debería incrementar cero', async () => {
      mockRequest.query = { number: '0' };

      await mathController.incrementNumber(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        original: 0,
        result: 1
      });
    });

    it('debería retornar error si no se proporciona el parámetro number', async () => {
      mockRequest.query = {};

      await mathController.incrementNumber(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'Se requiere el parámetro "number"'
      });
    });

    it('debería retornar error con un valor no numérico', async () => {
      mockRequest.query = { number: 'abc' };

      await mathController.incrementNumber(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'El valor debe ser un número entero válido'
      });
    });
  });
});
