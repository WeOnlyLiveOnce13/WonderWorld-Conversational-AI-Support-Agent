import fs from 'fs';
import path from 'path';
import OpenAI from 'openai';
import { conversationRepository } from "../repositories/conversation.repository";
import template from "../prompts/chatbot.txt"

// implementation detail
const client = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});

const parkInfo = fs.readFileSync(path.join(__dirname, '..', 'prompts', 'WonderWorld.md'), 'utf8');
const instructions = template.replace('{{PARK_INFO}}', parkInfo);


type ChatResponse = {
    id: string;
    message: string;
};
// Public interface
// Leaky abstraction if we expose OpenAI type e.g. `response`
export const chatService = {
    async sendMessage(prompt: string, conversationId: string): Promise<ChatResponse> {
        // Placeholder implementation
        const response = await client.responses.create({
            model: 'gpt-4o-mini',                  // Small, fast, and good context window for a chatbot
            instructions: instructions,
            input: prompt,
            temperature: 0.2,                      // For precise and accurate response as it is a chatbot
            max_output_tokens: 100,                // Short responses for chatbot
            previous_response_id: conversationRepository.getLastResponseId(conversationId),
        });

        conversationRepository.setLastResponseId(conversationId, response.id);
        
        return {
            id: response.id,
            message: response.output_text
            // response.choices[0].message.content
        };
    }
}