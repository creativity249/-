import React from 'react';

export interface NotificationProps {
    message: string;
    type: 'success' | 'error';
    onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, type, onClose }) => {
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

    // This component will be positioned by its parent provider
    return (
        <div className={`fixed top-24 right-5 z-[200] flex items-center p-4 mb-4 text-white rounded-lg shadow-lg ${bgColor} animate-fadeInUp`} role="alert">
            <i className={`fas ${icon} text-xl`}></i>
            <div className="mr-3 text-base font-medium">{message}</div>
            <button type="button" className="mr-auto -mx-1.5 -my-1.5 bg-white/20 text-white rounded-lg focus:ring-2 focus:ring-white/50 p-1.5 hover:bg-white/30 inline-flex h-8 w-8" onClick={onClose} aria-label="Close">
                <span className="sr-only">Close</span>
                <i className="fas fa-times"></i>
            </button>
        </div>
    );
};

export default Notification;