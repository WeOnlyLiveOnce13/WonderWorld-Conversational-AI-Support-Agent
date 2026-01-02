import axios from 'axios';
import {  useRef, useState } from 'react';
import TypingIndicator from './TypingIndicator';
import type { Message } from './ChatMessages';
import ChatMessages from './ChatMessages';
import ChatInput, { type ChatFormData } from './ChatInput';
import popSound from '../../assets/sounds/pop.mp3';
import notificationSound from '../../assets/sounds/notification.mp3';


const popAudio = new Audio(popSound);
popAudio.volume = 0.2;

const notificationAudio = new Audio(notificationSound);
notificationAudio.volume = 0.2; 

type ChatResponse = {
   message: string;
};



const ChatBot = () => {
   const [messages, setMessages] = useState<Message[]>([]);
   const [isBotTyping, setIsBotTyping] = useState(false);
   const [error, setError] = useState('');
   
   // ConvId is not supposed to change thus `useRef` instead of `useState`
   const conversationId = useRef(crypto.randomUUID());


   const onSubmit = async ({ prompt }: ChatFormData) => {
      try {
         setMessages((prev) => [...prev, { content: prompt, role: 'user' }]);
         setIsBotTyping(true);
         setError('');
         popAudio.play();

         
         // Or using `fetch()

         const { data } = await axios.post<ChatResponse>('/api/chat', {
            prompt,
            conversationId: conversationId.current,
         });
         //console.log('Response from chatbot:', data);
         setMessages((prev) => [
            ...prev,
            { content: data.message, role: 'bot' },
         ]);
         notificationAudio.play();
      } catch (error) {
         // Consider Sentry for global error log
         console.error('Error communicating with chatbot:', error);
         setError('Sorry, something went wrong. Please try again later.');
      } finally {
         setIsBotTyping(false);
      }
   };

   

   

   return (
      <div className="flex flex-col h-full">
         <div className="mb-4 flex flex-col flex-1 gap-3 overflow-y-auto">
            <ChatMessages messages={messages} />
            {isBotTyping && <TypingIndicator /> }
            {error && <div className="text-red-600">{error}</div>}
         </div>
         <ChatInput onSubmit={onSubmit}/>
      </div>
   );
};

export default ChatBot;
