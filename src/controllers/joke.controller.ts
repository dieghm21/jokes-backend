import { Request, Response } from 'express';
import { JokeService } from '../services/joke.service';
import { getChuckNorrisJoke, getDadJoke, getPairedJokes } from '../services/external-jokes.service';

export class JokeController {
  private jokeService: JokeService;

  constructor(jokeService?: JokeService) {
    this.jokeService = jokeService || new JokeService();
  }

  async getJoke(req: Request, res: Response): Promise<void> {
    try {
      const { type } = req.params;

      if (!type) {
        // No parameter: return random joke from database
        const joke = await this.jokeService.getRandomJoke();
        
        if (!joke) {
          res.status(404).json({ 
            error: 'No jokes available in database' 
          });
          return;
        }

        res.json({ 
          joke: joke.text,
          source: joke.source || 'database',
          id: joke.id
        });
        return;
      }

      // With Chuck or Dad parameter
      if (type.toLowerCase() === 'chuck') {
        const joke = await getChuckNorrisJoke();
        res.json({ 
          joke,
          source: 'Chuck Norris API'
        });
        return;
      }

      if (type.toLowerCase() === 'dad') {
        const joke = await getDadJoke();
        res.json({ 
          joke,
          source: 'Dad Jokes API'
        });
        return;
      }

      // Invalid value
      res.status(400).json({ 
        error: 'Invalid joke type. Use "Chuck" or "Dad"' 
      });
    } catch (error) {
      console.error('Error in getJoke:', error);
      res.status(500).json({ 
        error: 'Error fetching joke',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async createJoke(req: Request, res: Response): Promise<void> {
    try {
      const { text, source } = req.body;

      if (!text || text.trim() === '') {
        res.status(400).json({ 
          error: 'El texto del chiste es requerido' 
        });
        return;
      }

      const joke = await this.jokeService.createJoke(text, source);
      res.status(201).json({
        message: 'Joke created successfully',
        joke
      });
    } catch (error) {
      console.error('Error in createJoke:', error);
      res.status(500).json({ 
        error: 'Error creating joke',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async updateJoke(req: Request, res: Response): Promise<void> {
    try {
      const { number } = req.params;
      const { text } = req.body;

      if (!text || text.trim() === '') {
        res.status(400).json({ 
          error: 'Joke text is required' 
        });
        return;
      }

      const id = parseInt(number);
      if (isNaN(id)) {
        res.status(400).json({ 
          error: 'Joke number must be a valid integer' 
        });
        return;
      }

      const joke = await this.jokeService.updateJoke(id, text);

      if (!joke) {
        res.status(404).json({ 
          error: 'Joke not found' 
        });
        return;
      }

      res.json({
        message: 'Joke updated successfully',
        joke
      });
    } catch (error) {
      console.error('Error in updateJoke:', error);
      res.status(500).json({ 
        error: 'Error updating joke',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async deleteJoke(req: Request, res: Response): Promise<void> {
    try {
      const { number } = req.params;

      const id = parseInt(number);
      if (isNaN(id)) {
        res.status(400).json({ 
          error: 'Joke number must be a valid integer' 
        });
        return;
      }

      const deleted = await this.jokeService.deleteJoke(id);

      if (!deleted) {
        res.status(404).json({ 
          error: 'Joke not found' 
        });
        return;
      }

      res.json({
        message: 'Joke deleted successfully',
        id
      });
    } catch (error) {
      console.error('Error in deleteJoke:', error);
      res.status(500).json({ 
        error: 'Error deleting joke',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async getPairedJokes(req: Request, res: Response): Promise<void> {
    try {
      console.log('[Controller] Starting paired jokes request...');
      
      // Get number of pairs (default 5)
      const count = req.query.count ? parseInt(req.query.count as string) : 5;
      
      // Validate count parameter
      if (isNaN(count) || count < 1 || count > 10) {
        res.status(400).json({ 
          error: 'Count parameter must be a number between 1 and 10' 
        });
        return;
      }

      console.log(`[Controller] Requesting ${count} joke pairs...`);

      // Get paired jokes
      const pairedJokes = await getPairedJokes(count);

      console.log(`[Controller] Successful response with ${pairedJokes.length} joke pairs`);

      res.json({
        total: pairedJokes.length,
        jokes: pairedJokes
      });
    } catch (error) {
      console.error('[Controller] Error in getPairedJokes:', error);
      res.status(500).json({ 
        error: 'Error fetching paired jokes',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}
