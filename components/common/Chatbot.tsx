
import React, { useState, useRef, useEffect } from 'react';
import { getChatbotResponse } from '@/services/mockApiService';

interface Message {
    sender: 'user' | 'bot';
    text: string;
}

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'bot', text: 'مرحباً بك! أنا مساعدك الذكي في بوابة تشغيل الخريجين. كيف يمكنني مساعدتك اليوم؟' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatBodyRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = { sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsLoading(true);

        const response = await getChatbotResponse(inputValue);
        
        const botMessage: Message = { sender: 'bot', text: response.message };
        setMessages(prev => [...prev, botMessage]);
        setIsLoading(false);
    };

    return (
        <>
            <div className="fixed bottom-8 left-8 z-50">
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-16 h-16 bg-gradient-to-br from-[#1a5333] to-[#2e8b57] text-white rounded-full shadow-2xl flex items-center justify-center text-3xl transition-transform duration-300 hover:scale-110"
                    aria-label="افتح المساعد الذكي"
                >
                    <i className={`fas ${isOpen ? 'fa-times' : 'fa-robot'}`}></i>
                </button>
            </div>
            <div className={`fixed bottom-28 left-8 z-50 w-80 h-96 bg-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                <header className="bg-gradient-to-br from-[#1a5333] to-[#2e8b57] text-white p-4 rounded-t-2xl text-center font-bold">
                    المساعد الذكي
                </header>
                <div ref={chatBodyRef} className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-xl ${msg.sender === 'user' ? 'bg-[#d4af37] text-black' : 'bg-gray-200 text-black'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="p-3 rounded-xl bg-gray-200 text-black">
                                <i className="fas fa-spinner fa-spin"></i> يكتب الآن...
                            </div>
                        </div>
                    )}
                </div>
                <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 flex gap-2">
                    <input 
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="اكتب رسالتك..."
                        className="flex-1 p-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#1a5333]"
                    />
                    <button type="submit" className="w-10 h-10 bg-[#1a5333] text-white rounded-lg flex-shrink-0" aria-label="إرسال">
                        <i className="fas fa-paper-plane"></i>
                    </button>
                </form>
            </div>
        </>
    );
};

export default Chatbot;