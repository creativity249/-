import React from 'react';
import { Link } from 'react-router-dom';

const PasswordResetPage: React.FC = () => {
    return (
        <section className="min-h-screen bg-gradient-to-br from-[#1a5333] to-[#2e8b57] flex items-center justify-center py-24 px-5">
            <div className="bg-[rgba(255,255,255,0.95)] backdrop-blur-xl rounded-2xl p-8 sm:p-12 shadow-2xl w-full max-w-md border border-[rgba(255,255,255,0.2)] text-center">
                <h1 className="text-[#1a5333] text-4xl mb-4 font-extrabold">إعادة تعيين كلمة المرور</h1>
                <p className="text-gray-600 text-lg mb-8">أدخل بريدك الإلكتروني لإرسال رابط إعادة التعيين.</p>
                <form>
                    <div className="mb-6">
                        <label htmlFor="email" className="block mb-2 text-slate-700 font-semibold text-base text-right">
                            <i className="fas fa-envelope mr-2"></i>
                            البريد الإلكتروني
                        </label>
                        <input type="email" id="email" placeholder="example@domain.com" required className="w-full p-4 border-2 border-gray-200 rounded-2xl text-base transition-all duration-300 bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
                    </div>
                    <button type="submit" className="w-full p-4 border-none rounded-2xl text-lg font-bold cursor-pointer transition-all duration-300 flex items-center justify-center gap-2.5 mb-5 bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] hover:shadow-xl hover:-translate-y-1">
                        إرسال
                    </button>
                </form>
                 <div className="text-center pt-6 border-t border-gray-200">
                    <Link to="/login" className="text-emerald-600 no-underline transition-all duration-300 font-semibold hover:text-emerald-700">العودة إلى تسجيل الدخول</Link>
                </div>
            </div>
        </section>
    );
};

export default PasswordResetPage;