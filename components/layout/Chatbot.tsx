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
    
     useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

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
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-8 left-8 z-[60] w-16 h-16 bg-gradient-to-br from-[#1a5333] to-[#2e8b57] text-white rounded-full shadow-2xl flex items-center justify-center text-3xl transition-all duration-300 hover:scale-110 focus:outline-none"
                aria-label={isOpen ? "إغلاق المساعد الذكي" : "فتح المساعد الذكي"}
            >
                <i className={`fas transition-transform duration-300 ${isOpen ? 'fa-times' : 'fa-robot'}`}></i>
            </button>
            <div className={`fixed bottom-28 left-8 z-50 w-80 h-[28rem] bg-white rounded-2xl shadow-2xl flex flex-col transition-all duration-300 ease-in-out origin-bottom-left ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                <header className="bg-gradient-to-br from-[#1a5333] to-[#2e8b57] text-white p-4 rounded-t-2xl text-center font-bold flex justify-between items-center">
                    <span>المساعد الذكي</span>
                     <button onClick={() => setIsOpen(false)} className="text-white text-xl hover:opacity-80" aria-label="إغلاق">
                        <i className="fas fa-times"></i>
                    </button>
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