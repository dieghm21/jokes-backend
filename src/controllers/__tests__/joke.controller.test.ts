import { JokeController } from '../joke.controller';
import { JokeService } from '../../services/joke.service';
import * as externalJokesService from '../../services/external-jokes.service';
import { Request, Response } from 'express';

// Mock de los servicios
jest.mock('../../services/joke.service');
jest.mock('../../services/external-jokes.service');

describe('JokeController', () => {
  let jokeController: JokeController;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;
  let mockJokeService: JokeService;

  beforeEach(() => {
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    
    mockRequest = {
      params: {},
      body: {},
      query: {}
    };
    
    mockResponse = {
      json: jsonMock,
      status: statusMock
    };

    // Limpiar mocks
    jest.clearAllMocks();
    
    // Crear mock del servicio
    mockJokeService = {
      getRandomJoke: jest.fn(),
      createJoke: jest.fn(),
      updateJoke: jest.fn(),
      deleteJoke: jest.fn(),
      getJokeById: jest.fn(),
      getAllJokes: jest.fn()
    } as any;
    
    // Crear instancia del controlador con el servicio mockeado
    jokeController = new JokeController(mockJokeService);
  });

  describe('getJoke', () => {
    it('debería retornar un chiste aleatorio de la BD sin parámetro', async () => {
      const mockJoke = {
        id: 1,
        text: 'Test joke',
        source: 'database'
      };

      (mockJokeService.getRandomJoke as jest.Mock).mockResolvedValue(mockJoke);

      mockRequest.params = {};

      await jokeController.getJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        joke: 'Test joke',
        source: 'database',
        id: 1
      });
    });

    it('debería retornar un chiste de Chuck Norris', async () => {
      mockRequest.params = { type: 'Chuck' };
      
      (externalJokesService.getChuckNorrisJoke as jest.Mock).mockResolvedValue(
        'Chuck Norris can divide by zero.'
      );

      await jokeController.getJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        joke: 'Chuck Norris can divide by zero.',
        source: 'Chuck Norris API'
      });
    });

    it('debería retornar un chiste de Dad', async () => {
      mockRequest.params = { type: 'Dad' };
      
      (externalJokesService.getDadJoke as jest.Mock).mockResolvedValue(
        'Why did the scarecrow win an award? He was outstanding in his field.'
      );

      await jokeController.getJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        joke: 'Why did the scarecrow win an award? He was outstanding in his field.',
        source: 'Dad Jokes API'
      });
    });

    it('debería retornar error con tipo inválido', async () => {
      mockRequest.params = { type: 'Invalid' };

      await jokeController.getJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'Tipo de chiste no válido. Use "Chuck" o "Dad"'
      });
    });

    it('debería manejar error cuando no hay chistes en BD', async () => {
      (mockJokeService.getRandomJoke as jest.Mock).mockResolvedValue(null);
      mockRequest.params = {};

      await jokeController.getJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'No hay chistes disponibles en la base de datos'
      });
    });
  });

  describe('createJoke', () => {
    it('debería crear un chiste exitosamente', async () => {
      const mockJoke = {
        id: 1,
        text: 'New joke',
        source: 'custom'
      };

      (mockJokeService.createJoke as jest.Mock).mockResolvedValue(mockJoke);

      mockRequest.body = { text: 'New joke', source: 'custom' };

      await jokeController.createJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(201);
      expect(jsonMock).toHaveBeenCalledWith({
        message: 'Chiste creado exitosamente',
        joke: mockJoke
      });
    });

    it('debería retornar error si falta el texto', async () => {
      mockRequest.body = {};

      await jokeController.createJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'El texto del chiste es requerido'
      });
    });

    it('debería retornar error si el texto está vacío', async () => {
      mockRequest.body = { text: '   ' };

      await jokeController.createJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'El texto del chiste es requerido'
      });
    });
  });

  describe('updateJoke', () => {
    it('debería actualizar un chiste exitosamente', async () => {
      const mockJoke = {
        id: 1,
        text: 'Updated joke',
        source: 'custom'
      };

      (mockJokeService.updateJoke as jest.Mock).mockResolvedValue(mockJoke);

      mockRequest.params = { number: '1' };
      mockRequest.body = { text: 'Updated joke' };

      await jokeController.updateJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        message: 'Chiste actualizado exitosamente',
        joke: mockJoke
      });
    });

    it('debería retornar error si el ID no es válido', async () => {
      mockRequest.params = { number: 'abc' };
      mockRequest.body = { text: 'Updated joke' };

      await jokeController.updateJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'El número de chiste debe ser un entero válido'
      });
    });

    it('debería retornar error si el chiste no existe', async () => {
      (mockJokeService.updateJoke as jest.Mock).mockResolvedValue(null);

      mockRequest.params = { number: '999' };
      mockRequest.body = { text: 'Updated joke' };

      await jokeController.updateJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'Chiste no encontrado'
      });
    });
  });

  describe('deleteJoke', () => {
    it('debería eliminar un chiste exitosamente', async () => {
      (mockJokeService.deleteJoke as jest.Mock).mockResolvedValue(true);

      mockRequest.params = { number: '1' };

      await jokeController.deleteJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(jsonMock).toHaveBeenCalledWith({
        message: 'Chiste eliminado exitosamente',
        id: 1
      });
    });

    it('debería retornar error si el ID no es válido', async () => {
      mockRequest.params = { number: 'abc' };

      await jokeController.deleteJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'El número de chiste debe ser un entero válido'
      });
    });

    it('debería retornar error si el chiste no existe', async () => {
      (mockJokeService.deleteJoke as jest.Mock).mockResolvedValue(false);

      mockRequest.params = { number: '999' };

      await jokeController.deleteJoke(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(statusMock).toHaveBeenCalledWith(404);
      expect(jsonMock).toHaveBeenCalledWith({
        error: 'Chiste no encontrado'
      });
    });
  });
});
