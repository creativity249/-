import React, { useState, useEffect } from 'react';

interface ApplyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (cvFile: File) => void;
    jobTitle: string;
}

const ApplyModal: React.FC<ApplyModalProps> = ({ isOpen, onClose, onSubmit, jobTitle }) => {
    const [cvFile, setCvFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            // Reset state on close
            setCvFile(null);
            setError(null);
            setIsSubmitting(false);
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.type === 'application/pdf') {
                setCvFile(file);
                setError(null);
            } else {
                setError('يرجى اختيار ملف بصيغة PDF فقط.');
                setCvFile(null);
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!cvFile) {
            setError('يرجى إرفاق سيرتك الذاتية.');
            return;
        }
        setIsSubmitting(true);
        setError(null);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        onSubmit(cvFile);
        setIsSubmitting(false);
        onClose(); // Close modal on successful submission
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
                    <h2 className="text-2xl font-bold text-[#1a5333] mb-2">التقديم لوظيفة</h2>
                    <p className="text-gray-600 font-semibold">{jobTitle}</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block mb-2 font-semibold text-gray-700">إرفاق السيرة الذاتية (PDF)</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center transition-colors duration-300 hover:border-emerald-500 hover:bg-emerald-50">
                            <input 
                                type="file" 
                                id="cv-upload" 
                                className="hidden" 
                                accept=".pdf"
                                onChange={handleFileChange}
                            />
                            <label htmlFor="cv-upload" className="cursor-pointer text-emerald-600 font-semibold">
                                <i className="fas fa-upload mr-2"></i>
                                {cvFile ? 'تغيير الملف' : 'اختر ملف السيرة الذاتية'}
                            </label>
                            {cvFile && (
                                <div className="mt-4 text-sm text-emerald-800 bg-emerald-100 p-2 rounded-lg flex items-center justify-center gap-2">
                                    <i className="fas fa-file-pdf text-emerald-700"></i>
                                    <span>{cvFile.name}</span>
                                </div>
                            )}
                        </div>
                         {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full p-4 font-bold text-lg rounded-xl bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                         {isSubmitting ? (
                            <><i className="fas fa-spinner fa-spin mr-2"></i> جاري التقديم...</>
                        ) : (
                            <><i className="fas fa-paper-plane mr-2"></i> تأكيد التقديم</>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ApplyModal;