import React from 'react';
import PageHeader from '@/components/common/PageHeader';

const ContactPage: React.FC = () => {
    return (
        <>
            <PageHeader
                title="تواصل معنا"
                subtitle="نحن هنا للإجابة على جميع استفساراتكم. لا تترددوا في التواصل معنا."
            />

            <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-12" data-aos="fade-up">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <h2 className="text-3xl font-bold text-[#1a5333] mb-6">أرسل لنا رسالة</h2>
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block mb-2 font-semibold text-gray-700">الاسم الكامل</label>
                                <input type="text" id="name" required className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block mb-2 font-semibold text-gray-700">البريد الإلكتروني</label>
                                <input type="email" id="email" required className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                            </div>
                            <div>
                                <label htmlFor="subject" className="block mb-2 font-semibold text-gray-700">الموضوع</label>
                                <input type="text" id="subject" required className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block mb-2 font-semibold text-gray-700">رسالتك</label>
                                <textarea id="message" rows={5} required className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"></textarea>
                            </div>
                            <div>
                                <button type="submit" className="w-full p-4 font-bold text-lg rounded-xl bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                                    إرسال الرسالة
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold text-[#1a5333] mb-4">معلومات الاتصال</h3>
                             <div className="flex items-start mb-6 gap-4">
                                <i className="fas fa-map-marker-alt text-[#d4af37] text-2xl mt-1 shrink-0"></i>
                                <div>
                                    <h4 className="font-semibold">العنوان</h4>
                                    <p className="text-gray-600">الخرطوم، شارع النيل، مبنى الجهاز القومي لتشغيل الخريجين</p>
                                </div>
                            </div>
                            <div className="flex items-start mb-6 gap-4">
                                <i className="fas fa-phone text-[#d4af37] text-2xl mt-1 shrink-0"></i>
                                 <div>
                                    <h4 className="font-semibold">الهاتف</h4>
                                    <p className="text-gray-600">+249 123 456 789</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <i className="fas fa-envelope text-[#d4af37] text-2xl mt-1 shrink-0"></i>
                                 <div>
                                    <h4 className="font-semibold">البريد الإلكتروني</h4>
                                    <p className="text-gray-600">info@graduates-sd.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactPage;