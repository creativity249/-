import React, { useState, useEffect, useRef, useCallback } from 'react';
import { getStatsData } from '@/services/mockApiService';
import { Link } from 'react-router-dom';

interface Stat {
    icon: string;
    endValue: number;
    label: string;
    suffix?: string;
    link?: string;
}

interface StatCardProps {
    stat: Stat;
    delay: number;
}

const StatCounter: React.FC<{ endValue: number; suffix?: string }> = ({ endValue, suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLHeadingElement>(null);
    const duration = 2000;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    let start = 0;
                    const startTime = performance.now();
                    
                    const animateCount = (currentTime: number) => {
                        const elapsedTime = currentTime - startTime;
                        const progress = Math.min(elapsedTime / duration, 1);
                        start = Math.floor(progress * endValue);
                        setCount(start);
                        if (progress < 1) {
                            requestAnimationFrame(animateCount);
                        }
                    };
                    requestAnimationFrame(animateCount);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        }
    }, [endValue]);
    
    return <h3 ref={ref} className="text-5xl font-black text-[#1a5333] mb-2.5">{count}{suffix}</h3>;
};

const StatCard: React.FC<StatCardProps> = ({ stat, delay }) => {
    const commonClasses = "group bg-white rounded-2xl p-8 text-center shadow-lg transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden border border-gray-100 hover:-translate-y-4 hover:scale-105 hover:shadow-2xl h-full flex flex-col justify-center";

    const content = (
        <>
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${stat.link ? 'bg-gradient-to-br from-[#d4af37] to-[#e6c158]' : 'bg-gradient-to-br from-[#2e8b57] to-[#1e6fa9]'}`}>
                <i className={`fas ${stat.icon} ${stat.link ? 'text-[#1a5333]' : 'text-white'}`}></i>
            </div>
            <StatCounter endValue={stat.endValue} suffix={stat.suffix} />
            <p className="text-gray-600 font-semibold text-lg">{stat.label}</p>
            {stat.link && (
                 <div className="absolute top-4 right-4 text-gray-300 group-hover:text-[#1a5333] transition-colors text-sm">
                    <i className="fas fa-external-link-alt"></i>
                </div>
            )}
        </>
    );

    if (stat.link) {
        return (
            <Link to={stat.link} className={`${commonClasses} no-underline text-current`} data-aos="zoom-in" data-aos-delay={delay}>
                {content}
            </Link>
        );
    }

    return <div className={commonClasses} data-aos="zoom-in" data-aos-delay={delay}>{content}</div>;
};


const Stats: React.FC = () => {
    const [statsData, setStatsData] = useState<Stat[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState('');

    const fetchStats = useCallback(async () => {
        setIsLoading(true);
        const data = await getStatsData();
        setStatsData(data);
        setLastUpdated(new Date().toLocaleTimeString('ar-EG'));
        setIsLoading(false);
    }, []);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    return (
        <section className="py-24 bg-gradient-to-br from-white to-gray-50 relative">
            <div className="container w-[90%] max-w-7xl mx-auto px-5" data-aos="fade-up">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-[#1a5333] mb-4">إنجازاتنا بالأرقام</h2>
                    <p className="text-lg text-gray-600">نعمل باستمرار لتحقيق أهدافنا وخدمة مجتمع الخريجين</p>
                </div>
                {isLoading ? (
                    <div className="text-center text-2xl">
                        <i className="fas fa-spinner fa-spin mr-2"></i>
                         جاري تحميل الإحصائيات...
                    </div>
                ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {statsData.map((stat, index) => (
                        <StatCard key={index} stat={stat} delay={index * 50} />
                    ))}
                </div>
                )}
                 <div className="text-center mt-12 flex justify-center items-center gap-4 text-gray-500">
                    <p>آخر تحديث: {lastUpdated}</p>
                    <button onClick={fetchStats} disabled={isLoading} className="py-2 px-4 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50">
                        <i className={`fas fa-sync-alt ${isLoading ? 'fa-spin' : ''}`}></i> تحديث
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Stats;