import { Request, Response } from 'express';

export class MathController {
    // Calculate GCD (Greatest Common Divisor)
    private gcd(a: number, b: number): number {
        return b === 0 ? a : this.gcd(b, a % b);
    }

    // Calculate LCM (Least Common Multiple)
    private lcm(a: number, b: number): number {
        return Math.abs(a * b) / this.gcd(a, b);
    }

    // Calculate LCM of an array of numbers
    private lcmArray(numbers: number[]): number {
        return numbers.reduce((acc, num) => this.lcm(acc, num), 1);
    }

    async getLCM(req: Request, res: Response): Promise<void> {
        try {
            const { numbers } = req.query;

            if (!numbers) {
                res.status(400).json({ 
                    error: 'The "numbers" parameter is required' 
                });
                return;
            }

            // Parse numbers (can come as "1,2,3" or as array)
            let numberArray: number[];
            
            if (typeof numbers === 'string') {
                numberArray = numbers.split(',').map(n => Number.parseInt(n.trim()));
            } else if (Array.isArray(numbers)) {
                numberArray = numbers.map(n => Number.parseInt(n as string));
            } else {
                res.status(400).json({ 
                    error: 'Invalid number format' 
                });
                return;
            }

            // Validate that all are valid integers
            if (numberArray.some(n => Number.isNaN(n) || !Number.isInteger(n))) {
                res.status(400).json({ 
                    error: 'All values must be valid integers' 
                });
                return;
            }

            if (numberArray.length === 0) {
                res.status(400).json({ 
                    error: 'You must provide at least one number' 
                });
                return;
            }

            const result = this.lcmArray(numberArray);

            res.json({
                numbers: numberArray,
                lcm: result
            });
        } catch (error) {
            console.error('Error in getLCM:', error);
            res.status(500).json({ 
                error: 'Error calculating LCM',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    async incrementNumber(req: Request, res: Response): Promise<void> {
        try {
            const { number } = req.query;

            if (number === undefined) {
                res.status(400).json({ 
                    error: 'The "number" parameter is required' 
                });
                return;
            }

            const num = Number.parseInt(number as string);

            if (Number.isNaN(num) || !Number.isInteger(num)) {
                res.status(400).json({ 
                    error: 'The value must be a valid integer' 
                });
                return;
            }

            const result = num + 1;

            res.json({
                original: num,
                result
            });
        } catch (error) {
            console.error('Error in incrementNumber:', error);
            res.status(500).json({ 
                error: 'Error incrementing number',
                message: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}
