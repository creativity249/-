import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-[#1a5333] to-[#144028] text-white pt-24 pb-8 relative" data-aos="fade-in">
        <div className="container w-[90%] max-w-7xl mx-auto px-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 mb-14">
                <div className="flex flex-col">
                    <Link to="/" className="flex items-center gap-7 no-underline mb-8">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#f7e98e] rounded-[30px] flex items-center justify-center">
                            <i className="fas fa-user-graduate text-[#1a5333] text-3xl"></i>
                        </div>
                        <div className="text-xl font-black bg-gradient-to-br from-[#d4af37] to-white bg-clip-text text-transparent">الجهاز القومي<br/>لتشغيل الخريجين</div>
                    </Link>
                    <p className="mb-8 text-gray-300 leading-8 text-lg">نعمل على ربط الخريجين بفرص العمل المناسبة وتأهيلهم لسوق العمل، للمساهمة في بناء مستقبل السودان وتحقيق التنمية المستدامة.</p>
                </div>
                
                <div>
                    <h3 className="mb-8 relative pb-4 text-2xl font-bold after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-16 after:h-1 after:bg-gradient-to-r after:from-[#d4af37] after:to-transparent">روابط سريعة</h3>
                    <ul className="list-none">
                        <li className="mb-4"><Link to="/about" className="text-gray-300 no-underline transition-all duration-300 flex items-center gap-3 text-lg hover:text-[#d4af37] hover:translate-x-[-8px]"><i className="fas fa-chevron-left text-xs"></i> عن الجهاز</Link></li>
                        <li className="mb-4"><Link to="/about" className="text-gray-300 no-underline transition-all duration-300 flex items-center gap-3 text-lg hover:text-[#d4af37] hover:translate-x-[-8px]"><i className="fas fa-chevron-left text-xs"></i> خدماتنا</Link></li>
                        <li className="mb-4"><Link to="/jobs" className="text-gray-300 no-underline transition-all duration-300 flex items-center gap-3 text-lg hover:text-[#d4af37] hover:translate-x-[-8px]"><i className="fas fa-chevron-left text-xs"></i> فرص العمل</Link></li>
                        <li className="mb-4"><Link to="/training" className="text-gray-300 no-underline transition-all duration-300 flex items-center gap-3 text-lg hover:text-[#d4af37] hover:translate-x-[-8px]"><i className="fas fa-chevron-left text-xs"></i> التدريب والتأهيل</Link></li>
                        <li className="mb-4"><Link to="/terms" className="text-gray-300 no-underline transition-all duration-300 flex items-center gap-3 text-lg hover:text-[#d4af37] hover:translate-x-[-8px]"><i className="fas fa-chevron-left text-xs"></i> الشروط والأحكام</Link></li>
                        <li className="mb-4"><Link to="/privacy" className="text-gray-300 no-underline transition-all duration-300 flex items-center gap-3 text-lg hover:text-[#d4af37] hover:translate-x-[-8px]"><i className="fas fa-chevron-left text-xs"></i> سياسة الخصوصية</Link></li>
                    </ul>
                </div>
                
                <div>
                    <h3 className="mb-8 relative pb-4 text-2xl font-bold after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-16 after:h-1 after:bg-gradient-to-r after:from-[#d4af37] after:to-transparent">تواصل معنا</h3>
                    <div className="flex items-start mb-6 gap-4">
                        <i className="fas fa-map-marker-alt text-[#d4af37] text-xl mt-1 shrink-0"></i>
                        <div className="text-gray-300">الخرطوم، شارع النيل، مبنى الجهاز القومي لتشغيل الخريجين</div>
                    </div>
                    <div className="flex items-start mb-6 gap-4">
                        <i className="fas fa-phone text-[#d4af37] text-xl mt-1 shrink-0"></i>
                        <div className="text-gray-300">+249 123 456 789</div>
                    </div>
                    <div className="flex items-start mb-6 gap-4">
                        <i className="fas fa-envelope text-[#d4af37] text-xl mt-1 shrink-0"></i>
                        <div className="text-gray-300">info@graduates-sd.com</div>
                    </div>
                </div>

                <div>
                    <h3 className="mb-8 relative pb-4 text-2xl font-bold after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-16 after:h-1 after:bg-gradient-to-r after:from-[#d4af37] after:to-transparent">تابعنا</h3>
                    <div className="flex gap-4">
                        <a href="#" className="w-14 h-14 bg-[rgba(255,255,255,0.1)] rounded-full flex items-center justify-center text-white no-underline transition-all duration-300 text-2xl hover:bg-[#d4af37] hover:text-[#1a5333] hover:-translate-y-2 hover:scale-110 hover:shadow-[0_10px_25px_rgba(212,175,55,0.3)]"><i className="fab fa-facebook-f"></i></a>
                        <a href="#" className="w-14 h-14 bg-[rgba(255,255,255,0.1)] rounded-full flex items-center justify-center text-white no-underline transition-all duration-300 text-2xl hover:bg-[#d4af37] hover:text-[#1a5333] hover:-translate-y-2 hover:scale-110 hover:shadow-[0_10px_25px_rgba(212,175,55,0.3)]"><i className="fab fa-twitter"></i></a>
                        <a href="#" className="w-14 h-14 bg-[rgba(255,255,255,0.1)] rounded-full flex items-center justify-center text-white no-underline transition-all duration-300 text-2xl hover:bg-[#d4af37] hover:text-[#1a5333] hover:-translate-y-2 hover:scale-110 hover:shadow-[0_10px_25px_rgba(212,175,55,0.3)]"><i className="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
            </div>
            
            <div className="text-center pt-10 border-t border-[rgba(255,255,255,0.1)] text-gray-400 text-base">
                © 2025 الجهاز القومي لتشغيل الخريجين – الخرطوم. جميع الحقوق محفوظة.
            </div>
        </div>
    </footer>
  );
};

export default Footer;