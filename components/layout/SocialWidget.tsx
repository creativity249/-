import React, { useState } from 'react';

const SocialWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const socialLinks = [
        { name: 'WhatsApp', icon: 'fab fa-whatsapp', color: 'bg-green-500', href: '#' },
        { name: 'Telegram', icon: 'fab fa-telegram-plane', color: 'bg-blue-500', href: '#' },
        { name: 'Facebook', icon: 'fab fa-facebook-f', color: 'bg-blue-800', href: '#' },
        { name: 'TikTok', icon: 'fab fa-tiktok', color: 'bg-black', href: '#' },
    ];

    return (
        <div className="fixed bottom-28 right-8 z-50 flex flex-col items-center gap-3">
            {/* Social Links Container */}
            <div className={`flex flex-col items-center gap-3 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                {socialLinks.map((link, index) => (
                    <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl shadow-lg transition-all duration-300 ease-in-out hover:scale-110 ${link.color}`}
                        style={{
                            transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                            transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.5)',
                        }}
                    >
                        <i className={link.icon}></i>
                    </a>
                ))}
            </div>

            {/* Main Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-gradient-to-br from-[#1a5333] to-[#2e8b57] text-white rounded-full shadow-2xl flex items-center justify-center text-2xl transition-all duration-300 hover:scale-110 focus:outline-none"
                aria-label="Toggle social media links"
            >
                <i className={`fas transition-transform duration-300 ${isOpen ? 'fa-times' : 'fa-share-alt'}`}></i>
            </button>
        </div>
    );
};

export default SocialWidget;