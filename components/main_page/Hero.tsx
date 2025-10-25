import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
    return (
        <section className="bg-gradient-to-br from-[#1a5333] to-[#1e6fa9] text-white py-48 px-0 text-center relative min-h-screen flex items-center justify-center">
            <div className="container w-[90%] max-w-4xl mx-auto px-5 relative z-10">
                <div className="hero-content">
                    <h1 className="text-5xl lg:text-6xl mb-6 leading-tight animate-fadeInUp bg-gradient-to-br from-white to-[#d4af37] bg-clip-text text-transparent" style={{textShadow: '2px 2px 10px rgba(0, 0, 0, 0.3)'}}>
                        مستقبلك يبدأ من هنا... فرص عمل وتدريب لكل خريج
                    </h1>
                    <p className="text-xl lg:text-2xl mb-10 opacity-90 animate-fadeInUp-2 leading-8">
                        الجهاز القومي لتشغيل الخريجين – الخرطوم، بوابتك للنجاح المهني وبناء مستقبل السودان. نقدم لك أحدث الوظائف وبرامج التدريب المتطورة لتحقيق طموحاتك.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-5 animate-fadeInUp-4">
                        <Link to="/jobs" className="py-3.5 px-8 rounded-2xl cursor-pointer font-bold transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] inline-flex items-center justify-center gap-2.5 text-center relative overflow-hidden text-base bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] shadow-[0_8px_25px_rgba(212,175,55,0.3)] hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_30px_rgba(212,175,55,0.4)] no-underline">
                            <i className="fas fa-briefcase"></i> تصفح فرص العمل
                        </Link>
                        <Link to="/register" className="py-3.5 px-8 rounded-2xl cursor-pointer font-bold transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] inline-flex items-center justify-center gap-2.5 text-center relative overflow-hidden text-base bg-[rgba(255,255,255,0.1)] text-white border-2 border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.15)] hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)] no-underline">
                            <i className="fas fa-user-plus"></i> سجل كخريج
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;