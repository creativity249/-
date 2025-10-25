// Fix: Implement the LoginPage component.
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import type { User } from '@/types';
import { userTypes } from '@/constants';

type UserType = 'graduate' | 'employer' | 'funder' | 'admin';

const LoginPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState<UserType>('graduate');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/dashboard";

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Mock authentication for different user types
        const mockUsers: Record<UserType, User> = {
            graduate: { id: 1, firstName: 'أحمد', lastName: 'علي', email: 'graduate@test.com', type: 'graduate' },
            employer: { id: 2, firstName: 'سارة', lastName: 'خالد', email: 'employer@test.com', type: 'employer', companyName: 'شركة تك برو' },
            funder: { id: 3, firstName: 'عمر', lastName: 'يوسف', email: 'funder@test.com', type: 'funder', funderName: 'صندوق الاستثمار الوطني' },
            admin: { id: 4, firstName: 'مسؤول', lastName: 'النظام', email: 'mmm@admin.com', type: 'admin' },
        };
        
        const expectedUser = mockUsers[userType];
        
        const isPasswordCorrect = userType === 'admin'
            ? password === 'Mmm@0613#'
            : password === 'password123';

        if (email === expectedUser.email && isPasswordCorrect) {
            login(expectedUser);
            navigate(from, { replace: true });
        } else {
            setError('البريد الإلكتروني أو كلمة المرور غير صحيحة لهذا النوع من الحساب.');
        }
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-[#1a5333] to-[#2e8b57] flex items-center justify-center py-24 px-5">
            <div className="bg-[rgba(255,255,255,0.95)] backdrop-blur-xl rounded-2xl p-8 sm:p-12 shadow-2xl w-full max-w-lg border border-[rgba(255,255,255,0.2)]">
                <div className="text-center">
                    <h1 className="text-[#1a5333] text-4xl mb-4 font-extrabold">تسجيل الدخول</h1>
                    <p className="text-gray-700 text-lg mb-8">مرحباً بعودتك! يرجى إدخال بياناتك للمتابعة.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 justify-center gap-2 mb-8 bg-gray-100 p-2 rounded-full">
                    {userTypes.map(({ key, label, icon }) => (
                        <button 
                            key={key}
                            onClick={() => setUserType(key as UserType)}
                            className={`flex-1 py-2 px-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base ${userType === key ? 'bg-[#1a5333] text-white shadow-md' : 'bg-transparent text-gray-700'}`}
                        >
                             <i className={`fas ${icon}`}></i>
                            <span>{label}</span>
                        </button>
                    ))}
                </div>
                
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6 text-center flex items-center justify-center" role="alert">
                        <i className="fas fa-exclamation-triangle mr-3 text-xl"></i>
                        <span className="font-semibold">{error}</span>
                    </div>
                )}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                         <label htmlFor="email" className="block mb-2 font-semibold text-base text-right text-slate-700">
                            <i className="fas fa-envelope mr-2"></i>
                            البريد الإلكتروني
                        </label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder={userType === 'admin' ? "أدخل بريدك الإلكتروني" : `${userType}@test.com`} className="w-full p-4 border-2 border-gray-200 rounded-2xl text-base transition-all duration-300 bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="password" className="block mb-2 font-semibold text-base text-right text-slate-700">
                            <i className="fas fa-lock mr-2"></i>
                             كلمة المرور
                        </label>
                        <div className="relative">
                            <input 
                                type={showPassword ? 'text' : 'password'} 
                                id="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                placeholder={userType === 'admin' ? "أدخل كلمة المرور" : "password123"}
                                className="w-full p-4 border-2 border-gray-200 rounded-2xl text-base transition-all duration-300 bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" 
                            />
                            <button 
                                type="button" 
                                onClick={() => setShowPassword(!showPassword)} 
                                className="absolute top-1/2 left-4 -translate-y-1/2 text-xl text-gray-500 hover:text-gray-800"
                                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                            >
                                <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center">
                            <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded" />
                            <label htmlFor="remember-me" className="mr-2 block text-sm text-gray-900">
                                تذكرني
                            </label>
                        </div>
                        <div className="text-sm">
                            <Link to="/password-reset" className="font-semibold text-emerald-600 hover:text-emerald-500">
                                نسيت كلمة المرور؟
                            </Link>
                        </div>
                    </div>
                    <button type="submit" className="w-full p-4 border-none rounded-2xl text-lg font-bold cursor-pointer transition-all duration-300 flex items-center justify-center gap-2.5 mb-5 bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] hover:shadow-xl hover:-translate-y-1">
                        تسجيل الدخول
                    </button>
                </form>
                <div className="text-center pt-6 border-t border-gray-200">
                    <p className="text-gray-600">
                        ليس لديك حساب؟ <Link to="/register" className="text-emerald-600 no-underline transition-all duration-300 font-semibold hover:text-emerald-700">أنشئ حساباً الآن</Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LoginPage;