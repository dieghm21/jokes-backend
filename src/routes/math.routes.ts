import { Router } from 'express';
import { MathController } from '../controllers/math.controller';

const router = Router();
const mathController = new MathController();

/**
 * @route GET /math/lcm?numbers=1,2,3
 * @description Calculates the least common multiple of a list of numbers
 */
router.get('/lcm', (req, res) => mathController.getLCM(req, res));

/**
 * @route GET /math/increment?number=5
 * @description Increments a number by 1
 */
router.get('/increment', (req, res) => mathController.incrementNumber(req, res));

export default router;
