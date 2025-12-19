import { Router } from 'express';
import { JokeController } from '../controllers/joke.controller';

const router = Router();
const jokeController = new JokeController();

/**
 * @route GET /jokes/paired
 * @description Gets paired jokes from Chuck Norris and Dad Jokes
 */
router.get('/paired', (req, res) => jokeController.getPairedJokes(req, res));

/**
 * @route GET /jokes/:type?
 * @description Gets a joke (random, Chuck or Dad)
 */
router.get('/:type?', (req, res) => jokeController.getJoke(req, res));

/**
 * @route POST /jokes
 * @description Creates a new joke in the database
 */
router.post('/', (req, res) => jokeController.createJoke(req, res));

/**
 * @route PUT /jokes/:number
 * @description Updates an existing joke
 */
router.put('/:number', (req, res) => jokeController.updateJoke(req, res));

/**
 * @route DELETE /jokes/:number
 * @description Deletes a joke
 */
router.delete('/:number', (req, res) => jokeController.deleteJoke(req, res));

export default router;
