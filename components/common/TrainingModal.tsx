import React, { useState, useEffect } from 'react';

interface TrainingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: () => void;
    courseTitle: string;
    courseFee: number;
}

const TrainingModal: React.FC<TrainingModalProps> = ({ isOpen, onClose, onSubmit, courseTitle, courseFee }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setIsSubmitting(false);
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        onSubmit();
        setIsSubmitting(false);
        onClose();
    };
    
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm animate-fadeInUp-2"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-2xl shadow-2xl w-full max-w-lg m-4 p-8 relative transform transition-transform duration-300 scale-95 animate-fadeInUp"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 left-4 text-gray-500 hover:text-gray-800 text-2xl">
                    <i className="fas fa-times"></i>
                </button>
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-[#1a5333] mb-2">التسجيل في دورة</h2>
                    <p className="text-gray-600 font-semibold">{courseTitle}</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="phone" className="block mb-2 font-semibold text-gray-700">رقم الهاتف</label>
                        <input type="tel" id="phone" required placeholder="0912345678" className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                    </div>
                    <div>
                        <label htmlFor="address" className="block mb-2 font-semibold text-gray-700">السكن</label>
                        <input type="text" id="address" required placeholder="الخرطوم، الرياض" className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                    </div>
                     <div>
                        <label htmlFor="age" className="block mb-2 font-semibold text-gray-700">العمر</label>
                        <input type="number" id="age" required placeholder="25" className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                    </div>

                    <div className="p-4 bg-gray-100 rounded-lg text-center">
                        <h3 className="font-bold text-lg text-gray-800">تفاصيل الدفع</h3>
                        <p className="text-gray-600">مبلغ الكورس: <span className="font-bold">{courseFee.toLocaleString('ar-EG')} جنيه سوداني</span></p>
                        <p className="text-sm text-gray-500 mt-2">يرجى تحويل المبلغ عن طريق الحسابات البنكية المعتمدة لدينا.</p>
                    </div>

                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full p-4 font-bold text-lg rounded-xl bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                         {isSubmitting ? (
                            <><i className="fas fa-spinner fa-spin mr-2"></i> جاري تأكيد التسجيل...</>
                        ) : (
                            <><i className="fas fa-check-circle mr-2"></i> تأكيد التسجيل</>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TrainingModal;