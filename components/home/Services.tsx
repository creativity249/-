import React from 'react';
import { Link } from 'react-router-dom';

const ServiceCard: React.FC<{ icon: string; title: string; description: string; linkText: string; linkTo: string; }> = ({ icon, title, description, linkText, linkTo }) => (
    <div className="bg-white rounded-2xl p-10 text-center shadow-lg transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden border border-gray-100 hover:-translate-y-5 hover:scale-105 hover:shadow-2xl h-full flex flex-col">
        <div className="w-24 h-24 bg-gradient-to-br from-gray-50 to-white rounded-full flex items-center justify-center mx-auto mb-8 text-[#1a5333] text-4xl relative shadow-xl transition-all duration-400 group-hover:bg-gradient-to-br group-hover:from-[#2e8b57] group-hover:to-[#1e6fa9] group-hover:text-white group-hover:scale-110 group-hover:rotate-12">
            <i className={`fas ${icon}`}></i>
        </div>
        <div className="flex-grow">
            <h3 className="mb-6 text-[#1a5333] text-2xl font-bold">{title}</h3>
            <p className="mb-8 text-gray-600 leading-8 text-lg">{description}</p>
        </div>
        <Link to={linkTo} className="py-3 px-8 rounded-full cursor-pointer font-bold transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] inline-flex items-center justify-center gap-2.5 text-center relative overflow-hidden text-base bg-gradient-to-r from-[#2e8b57] to-[#1e6fa9] text-white hover:scale-105 hover:shadow-lg no-underline mt-auto">
            {linkText}
        </Link>
    </div>
);

const Services: React.FC = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container w-[90%] max-w-7xl mx-auto px-5" data-aos="fade-up">
                <h2 className="text-center mb-20 relative text-4xl md:text-5xl text-[#1a5333] font-extrabold after:content-[''] after:absolute after:-bottom-5 after:left-1/2 after:-translate-x-1/2 after:w-32 after:h-[5px] after:bg-gradient-to-r after:from-[#1a5333] after:to-[#d4af37] after:rounded-md" data-aos="fade-down">خدماتنا لمستقبل أفضل</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <div className="group" data-aos="fade-up" data-aos-delay="100">
                        <ServiceCard
                            icon="fa-briefcase"
                            title="فرص عمل متنوعة"
                            description="تصفح أحدث الوظائف الشاغرة في مختلف القطاعات والاختصاصات مع نظام مطابقة ذكي يوصي بالوظائف المناسبة لمهاراتك وخبراتك."
                            linkText="استكشف الوظائف"
                            linkTo="/jobs"
                        />
                    </div>
                    <div className="group" data-aos="fade-up" data-aos-delay="200">
                        <ServiceCard
                            icon="fa-graduation-cap"
                            title="برامج تدريب وتأهيل"
                            description="دورات تدريبية متخصصة لتلبية احتياجات سوق العمل، مع شهادات معتمدة ومدربين محترفين في مختلف المجالات والتخصصات."
                            linkText="اكتشف برامج التدريب"
                            linkTo="/training"
                        />
                    </div>
                    <div className="group" data-aos="fade-up" data-aos-delay="300">
                        <ServiceCard
                            icon="fa-lightbulb"
                            title="دعم ريادة الأعمال"
                            description="استشارات ودعم للخريجين أصحاب الأفكار الريادية، مع تمويل وتوجيه لتحويل أفكارهم إلى مشاريع ناجحة ومستدامة."
                            linkText="اطلب تمويل الآن"
                            linkTo="/funding"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;