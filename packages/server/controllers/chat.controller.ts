import type { Request, Response } from 'express';
import { chatService } from '../services/chat.service';
import zod from 'zod';


// ------ Validation Schema (Implementation Detail) ------
const chatSchema = zod.object({
   prompt: zod.string()
      .trim()
      .min(1, 'A Prompt is required')
      .max(500, 'Your prompt is too long.'),
   conversationId: zod.string().uuid(),
});


// ------- Controller (Public Interface) -------
export const chatController = {
    async sendMessage(req: Request, res: Response) {
        // Validate request body
        const parseResult = chatSchema.safeParse(req.body);

        if (!parseResult.success) {
            res.status(400).json({ errors: parseResult.error.format() });
            return;
        }


        try {
            const { prompt, conversationId } = req.body;
            const response = await chatService.sendMessage(prompt, conversationId);
            
            res.json({ message: response.message, })
        } catch (error) {
            res.status(500).json({ error: 'Failed to generate a response.' });
        }
    }
}