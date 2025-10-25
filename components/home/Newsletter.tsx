import React, { useState } from 'react';

const Newsletter: React.FC = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setTimeout(() => {
                setSubscribed(false);
                setEmail('');
            }, 3000);
        }
    };

    return (
        <section className="py-24 bg-gradient-to-br from-[#2e8b57] to-[#1e6fa9] text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?random=1')" }}></div>
            <div className="container w-[90%] max-w-4xl mx-auto px-5 relative z-10" data-aos="zoom-in">
                <div className="newsletter-content">
                    <h2 className="mb-6 text-4xl lg:text-5xl font-extrabold">كن أول من يعلم بآخر الفرص والأخبار!</h2>
                    <p className="mb-10 text-lg lg:text-xl opacity-90 leading-8">اشترك في نشرتنا البريدية لتصلك أحدث الوظائف وبرامج التدريب والفعاليات مباشرة إلى بريدك الإلكتروني. لا تفوت فرصة التميز.</p>
                    {subscribed ? (
                        <div className="text-2xl font-bold p-4 bg-white/20 rounded-full">
                            شكراً لاشتراكك!
                        </div>
                    ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row mt-10 max-w-xl mx-auto rounded-full overflow-hidden shadow-2xl bg-white">
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 py-4 px-8 border-none text-lg bg-white text-gray-800 outline-none focus:ring-2 focus:ring-emerald-600 rounded-full sm:rounded-none sm:rounded-r-full" 
                            placeholder="أدخل بريدك الإلكتروني هنا" 
                            required
                        />
                        <button type="submit" className="bg-[#d4af37] text-[#1a5333] border-none py-4 px-10 font-extrabold cursor-pointer transition-all duration-300 flex items-center justify-center gap-2.5 text-lg hover:bg-[#e6c158] rounded-full sm:rounded-none sm:rounded-l-full">
                            <i className="fas fa-paper-plane"></i> اشترك الآن
                        </button>
                    </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Newsletter;