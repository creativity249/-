// Fix: Implement the RegisterPage component.
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import type { User } from '@/types';
import { sudanStates, registrationUserTypes } from '@/constants';
import { fileToBase64 } from '@/utils/file';

type UserType = 'graduate' | 'employer' | 'funder';

const RegisterPage: React.FC = () => {
    const [userType, setUserType] = useState<UserType>('graduate');
    const [formData, setFormData] = useState<Partial<User>>({
        firstName: '',
        lastName: '',
        email: '',
        major: '',
        university: '',
        state: '',
        residence: '',
        graduationYear: new Date().getFullYear(),
        companyName: '',
        industry: '',
        funderName: '',
        funderType: 'individual',
        investmentInterests: '',
        funderState: ''
    });
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [profilePicture, setProfilePicture] = useState<string | null>(null);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePictureChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const base64 = await fileToBase64(file);
            setProfilePicture(base64);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('كلمتا المرور غير متطابقتين.');
            return;
        }

        // Mock registration and login
        const mockUser: User = {
            id: Date.now(),
            firstName: formData.firstName || '',
            lastName: formData.lastName || '',
            email: formData.email || '',
            type: userType,
            profilePicture: profilePicture || undefined,
            ...formData
        };

        login(mockUser);
        navigate('/dashboard');
    };

    const renderFormFields = () => {
        const standardLabel = "block mb-2 font-semibold text-base text-right text-slate-700";
        const inputClass = "w-full p-4 border-2 border-gray-200 rounded-2xl bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all";
        const selectClass = `${inputClass} appearance-none`;

        switch (userType) {
            case 'graduate':
                return (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label htmlFor="firstName" className={standardLabel}>الاسم الأول</label>
                                <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required className={inputClass} />
                            </div>
                            <div>
                                <label htmlFor="lastName" className={standardLabel}>الاسم الأخير</label>
                                <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required className={inputClass} />
                            </div>
                        </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label htmlFor="university" className={standardLabel}>الجامعة</label>
                                <input type="text" id="university" name="university" value={formData.university} onChange={handleChange} required className={inputClass} />
                            </div>
                            <div>
                                <label htmlFor="major" className={standardLabel}>التخصص</label>
                                <input type="text" id="major" name="major" value={formData.major} onChange={handleChange} required className={inputClass} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                           <div>
                                <label htmlFor="state" className={standardLabel}>الولاية</label>
                                <select id="state" name="state" value={formData.state} onChange={handleChange} required className={selectClass}>
                                    <option value="">اختر الولاية</option>
                                    {sudanStates.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="residence" className={standardLabel}>مكان السكن</label>
                                <input type="text" id="residence" name="residence" value={formData.residence} onChange={handleChange} required className={inputClass} placeholder="مثال: بحري، شمبات"/>
                            </div>
                        </div>
                         <div className="mb-6">
                            <label htmlFor="graduationYear" className={standardLabel}>سنة التخرج</label>
                            <input type="number" id="graduationYear" name="graduationYear" value={formData.graduationYear} onChange={handleChange} required className={inputClass} placeholder="YYYY" min="1980" max={new Date().getFullYear()} />
                        </div>
                    </>
                );
            case 'employer':
                return (
                    <>
                        <div className="mb-6">
                            <label htmlFor="companyName" className={standardLabel}>اسم الشركة</label>
                            <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} required className={inputClass} />
                        </div>
                         <div className="mb-6">
                            <label htmlFor="industry" className={standardLabel}>مجال العمل</label>
                            <input type="text" id="industry" name="industry" value={formData.industry} onChange={handleChange} required className={inputClass} />
                        </div>
                    </>
                );
            case 'funder':
                 return (
                    <>
                        <div className="mb-6">
                            <label htmlFor="funderName" className={standardLabel}>اسم الممول / الجهة</label>
                            <input type="text" id="funderName" name="funderName" value={formData.funderName} onChange={handleChange} required className={inputClass} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label htmlFor="funderType" className={standardLabel}>نوع الممول</label>
                                <select id="funderType" name="funderType" value={formData.funderType} onChange={handleChange} required className={selectClass}>
                                    <option value="individual">فرد</option>
                                    <option value="organization">مؤسسة</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="funderState" className={standardLabel}>الولاية المستهدفة</label>
                                <select id="funderState" name="funderState" value={formData.funderState} onChange={handleChange} required className={selectClass}>
                                    <option value="">اختر الولاية</option>
                                    {sudanStates.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>
                         <div className="mb-6">
                            <label htmlFor="investmentInterests" className={standardLabel}>مجالات الاهتمام بالاستثمار</label>
                            <input type="text" id="investmentInterests" name="investmentInterests" value={formData.investmentInterests} onChange={handleChange} required className={inputClass} placeholder="مثال: تكنولوجيا، زراعة" />
                        </div>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <section className="min-h-screen bg-gradient-to-br from-[#1a5333] to-[#2e8b57] flex items-center justify-center py-24 px-5">
            <div className="bg-[rgba(255,255,255,0.95)] backdrop-blur-xl rounded-2xl p-8 sm:p-12 shadow-2xl w-full max-w-lg border border-[rgba(255,255,255,0.2)]">
                <div className="text-center">
                    <h1 className="text-[#1a5333] text-4xl mb-4 font-extrabold">إنشاء حساب جديد</h1>
                    <p className="text-gray-600 text-lg mb-8">اختر نوع الحساب المناسب لك.</p>
                </div>
                 
                <div className="flex justify-center gap-2 mb-8 bg-gray-100 p-2 rounded-full">
                    {registrationUserTypes.map(({ key, label, icon }) => (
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

                {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-6 text-center">{error}</p>}
                
                <form onSubmit={handleSubmit}>
                     <div className="flex justify-center mb-8">
                        <div className="relative">
                            <img 
                                src={profilePicture || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2FhYWFhYSIvPjxwYXRoIGQ9Ik01MCAyNUM2Mi4zOSAyNSA3NSA0Mi42MSA3NSA1MEM3NSA1Ny4zOSA2Mi4zOSA3NSAxNSA3NUgzNUMxMi42MSA3NSAyNSA1Ny4zOSAyNSA1MEMyNSAzNy42MSAzNy4zOSAyNSA1MCAyNVoiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSI1MCIgY3k9IjQwIiByPSIxMi41IiBmaWxsPSIjZmZmIi8+PC9zdmc+'}
                                alt="الصورة الشخصية"
                                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                            />
                            <label htmlFor="profilePicture" className="absolute -bottom-2 -left-2 w-10 h-10 bg-[#d4af37] text-[#1a5333] rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-[#e6c158] transition-colors">
                                <i className="fas fa-camera"></i>
                                <input type="file" id="profilePicture" name="profilePicture" accept="image/*" onChange={handlePictureChange} className="hidden" />
                            </label>
                        </div>
                    </div>
                     
                     {renderFormFields()}

                    <div className="mb-6">
                        <label htmlFor="email" className="block mb-2 font-semibold text-base text-right text-slate-700">البريد الإلكتروني</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full p-4 border-2 border-gray-200 rounded-2xl bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                    </div>
                     <div className="mb-6">
                        <label htmlFor="password" className="block mb-2 font-semibold text-base text-right text-slate-700">كلمة المرور</label>
                        <div className="relative">
                            <input 
                                type={showPassword ? 'text' : 'password'} 
                                id="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                className="w-full p-4 border-2 border-gray-200 rounded-2xl bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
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
                    <div className="mb-6">
                        <label htmlFor="confirmPassword" className="block mb-2 font-semibold text-base text-right text-slate-700">تأكيد كلمة المرور</label>
                        <div className="relative">
                            <input 
                                type={showConfirmPassword ? 'text' : 'password'} 
                                id="confirmPassword" 
                                value={confirmPassword} 
                                onChange={(e) => setConfirmPassword(e.target.value)} 
                                required 
                                className="w-full p-4 border-2 border-gray-200 rounded-2xl bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                             <button 
                                type="button" 
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                                className="absolute top-1/2 left-4 -translate-y-1/2 text-xl text-gray-500 hover:text-gray-800"
                                aria-label={showConfirmPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                            >
                                <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    <button type="submit" className="w-full p-4 border-none rounded-2xl text-lg font-bold cursor-pointer transition-all duration-300 flex items-center justify-center gap-2.5 mb-5 bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] hover:shadow-xl hover:-translate-y-1">
                        إنشاء حساب
                    </button>
                </form>
                <div className="text-center pt-6 border-t border-gray-200">
                    <p className="text-gray-600">
                        لديك حساب بالفعل؟ <Link to="/login" className="text-emerald-600 no-underline transition-all duration-300 font-semibold hover:text-emerald-700">سجل الدخول</Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default RegisterPage;