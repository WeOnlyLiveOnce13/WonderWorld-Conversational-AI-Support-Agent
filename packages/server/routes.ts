import express from 'express';
import type { Request, Response } from 'express';
import { chatController } from './controllers/chat.controller';



const router = express.Router();

// Root endpoint
router.get('/', (req: Request, res: Response) => {
   res.send('Hello from Bun server, we made it');
});


const apiRouter = express.Router();


// Health check endpoint
apiRouter.get('/hello', (req: Request, res: Response) => {
   res.json({ message: "Hey there from hello endpoint!"})
});

// Chat endpoint
apiRouter.post('/chat', chatController.sendMessage );

// Mount /api routes
router.use('/api', apiRouter);

export default router;