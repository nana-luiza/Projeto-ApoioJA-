
import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToBot, initializeChat } from '../services/geminiService';
import type { ChatMessage } from '../types';
import { Bot, User, Send } from 'lucide-react';
import type { Chat } from '@google/genai';


const ChatPage: React.FC = () => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initChat = async () => {
            const chatSession = await initializeChat();
            setChat(chatSession);
            setMessages([
                { id: 'init', text: 'Olá! Eu sou um assistente virtual de apoio. Como posso ajudar você hoje? Lembre-se, esta é uma conversa segura e anônima.', sender: 'bot' }
            ]);
        };
        initChat();
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading || !chat) return;

        const userMessage: ChatMessage = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const botResponse = await sendMessageToBot(chat, input);
            const botMessage: ChatMessage = { id: Date.now().toString() + 'b', text: botResponse, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage: ChatMessage = { id: Date.now().toString() + 'e', text: 'Desculpe, não consegui processar sua mensagem. Por favor, tente novamente.', sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="flex flex-col h-[calc(100vh-64px)] bg-[#EAF6FF]">
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-[#3F72AF] flex items-center justify-center text-white flex-shrink-0"><Bot size={20} /></div>}
                        <div className={`max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl ${msg.sender === 'user' ? 'bg-[#3F72AF] text-white rounded-br-none' : 'bg-white text-[#112D4E] shadow-sm rounded-bl-none'}`}>
                           <p className="whitespace-pre-wrap">{msg.text}</p>
                        </div>
                        {msg.sender === 'user' && <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-[#112D4E] flex-shrink-0"><User size={20} /></div>}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-start gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-[#3F72AF] flex items-center justify-center text-white"><Bot size={20} /></div>
                        <div className="max-w-xs px-4 py-3 rounded-2xl bg-white text-[#112D4E] shadow-sm rounded-bl-none">
                            <div className="flex items-center justify-center space-x-1">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-gray-200">
                <div className="max-w-4xl mx-auto flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Digite sua mensagem..."
                        className="flex-1 w-full px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-[#3F72AF] focus:border-transparent transition"
                        disabled={isLoading}
                    />
                    <button onClick={handleSend} disabled={isLoading || input.trim() === ''} className="bg-[#3F72AF] text-white rounded-full p-3 hover:bg-[#112D4E] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                        <Send size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
