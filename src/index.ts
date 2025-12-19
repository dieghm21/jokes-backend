import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'node:path';

import jokeRoutes from './routes/joke.routes';
import mathRoutes from './routes/math.routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger documentation
try {
    const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'));
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (error) {
    console.warn('Swagger documentation not available:', error);
}

// Routes
app.use('/jokes', jokeRoutes);
app.use('/math', mathRoutes);

// Health check
app.get('/', (_req: Request, res: Response) => {
    res.json({
        message: 'Jokes and Math API',
        version: '1.0.0',
        endpoints: {
            jokes: '/jokes',
            math: '/math',
            documentation: '/api-docs'
        }
    });
});

// 404 handler
app.use((_req: Request, res: Response) => {
    res.status(404).json({
        error: 'Endpoint not found'
    });
});

// Start server only if not in test mode
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`🚀 Server running at http://localhost:${PORT}`);
        console.log(`📚 Documentation available at http://localhost:${PORT}/api-docs`);
    });
}

export default app;
