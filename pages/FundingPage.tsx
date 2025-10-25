import React, { useState } from 'react';
import PageHeader from '@/components/common/PageHeader';

const FundingPage: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [alert, setAlert] = useState<{type: 'success' | 'error', message: string} | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setAlert(null);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setAlert({ type: 'success', message: 'تم استلام طلب التمويل بنجاح! سنتواصل معك قريباً.' });
            // Here you would typically clear the form
        }, 2500);
    };


    return (
        <>
            <PageHeader
                title="دعم وتمويل المشاريع"
                subtitle="لديك فكرة مشروع ريادية؟ نحن هنا لمساعدتك على تحويلها إلى حقيقة."
            />

            <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-4xl mx-auto px-5">
                    <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-lg border border-gray-100" data-aos="fade-up">
                        <h2 className="text-3xl font-bold text-[#1a5333] mb-2 text-center">نموذج طلب تمويل</h2>
                        <p className="text-gray-600 text-lg mb-8 text-center">يرجى ملء البيانات التالية بدقة لنتمكن من دراسة مشروعك.</p>
                        
                        {alert && (
                            <div className={`p-4 mb-6 rounded-lg text-center ${alert.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {alert.message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="projectName" className="block mb-2 font-semibold text-gray-700">اسم المشروع</label>
                                    <input type="text" id="projectName" required placeholder="مثال: منصة تعليمية عبر الإنترنت" className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                                </div>
                                <div>
                                    <label htmlFor="sector" className="block mb-2 font-semibold text-gray-700">قطاع المشروع</label>
                                    <select id="sector" required className="w-full p-3 border-2 border-gray-200 rounded-xl bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all">
                                        <option value="">اختر القطاع</option>
                                        <option value="technology">تكنولوجيا</option>
                                        <option value="agriculture">زراعة</option>
                                        <option value="health">صحة</option>
                                        <option value="education">تعليم</option>
                                        <option value="services">خدمات</option>
                                    </select>
                                </div>
                            </div>
                             <div>
                                <label htmlFor="amount" className="block mb-2 font-semibold text-gray-700">المبلغ المطلوب (بالجنيه السوداني)</label>
                                <input type="number" id="amount" required placeholder="5,000,000" className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                            </div>
                            <div>
                                <label htmlFor="description" className="block mb-2 font-semibold text-gray-700">وصف موجز للمشروع</label>
                                <textarea id="description" rows={5} required placeholder="اشرح فكرة مشروعك وأهدافه الرئيسية..." className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"></textarea>
                            </div>
                            <div>
                                <label htmlFor="businessPlan" className="block mb-2 font-semibold text-gray-700">خطة العمل (ملف PDF)</label>
                                <input type="file" id="businessPlan" accept=".pdf" required className="w-full p-3 border-2 border-gray-200 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-100 file:text-emerald-700 hover:file:bg-emerald-200 transition-all" />
                            </div>
                             <div>
                                <button type="submit" disabled={isLoading} className="w-full p-4 font-bold text-lg rounded-xl bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                     {isLoading ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin"></i>
                                            <span>جاري إرسال الطلب...</span>
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-paper-plane"></i>
                                            <span>إرسال طلب التمويل</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
};

export default FundingPage;