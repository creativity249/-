import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { NewsArticle } from '@/types';
import { getNewsData } from '@/services/mockApiService';
import SkeletonLoader from '@/components/common/SkeletonLoader';

const NewsCard: React.FC<{ article: NewsArticle, delay: number }> = ({ article, delay }) => (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] border border-gray-100 hover:-translate-y-4 hover:scale-105 hover:shadow-2xl group" data-aos="fade-up" data-aos-delay={delay}>
        <div className="h-64 overflow-hidden relative">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
        </div>
        <div className="p-8">
            <p className="text-gray-500 text-base mb-4 flex items-center gap-2">
                <i className="fas fa-calendar-alt text-[#2e8b57]"></i>
                {article.date}
            </p>
            <h3 className="text-xl font-bold mb-5 text-[#1a5333] leading-snug">{article.title}</h3>
            <Link to={`/news/${article.id}`} className="bg-transparent text-[#1a5333] border-2 border-[#1a5333] py-2.5 px-6 text-base rounded-full transition-all duration-300 hover:bg-[#1a5333] hover:text-white hover:-translate-y-0.5 no-underline">
                اقرأ المزيد
            </Link>
        </div>
    </div>
);

const News: React.FC = () => {
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            setIsLoading(true);
            const data = await getNewsData();
            setNews(data);
            setIsLoading(false);
        };
        fetchNews();
    }, []);

    return (
        <section className="py-24 bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
            <div className="container w-[90%] max-w-7xl mx-auto px-5" data-aos="fade-up">
                <h2 className="text-center mb-20 relative text-4xl md:text-5xl text-[#1a5333] font-extrabold after:content-[''] after:absolute after:-bottom-5 after:left-1/2 after:-translate-x-1/2 after:w-32 after:h-[5px] after:bg-gradient-to-r after:from-[#1a5333] after:to-[#d4af37] after:rounded-md" data-aos="fade-down">
                    آخر أخبارنا وفعالياتنا
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                     {isLoading ? (
                        Array.from({ length: 3 }).map((_, index) => <SkeletonLoader key={index} type="news" />)
                    ) : (
                        news.map((article, index) => (
                            <NewsCard key={article.id} article={article} delay={index * 100} />
                        ))
                    )}
                </div>
                 <div className="text-center mt-14" data-aos="fade-up">
                    <Link to="/news" className="py-4 px-10 rounded-full cursor-pointer font-bold transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] inline-flex items-center justify-center gap-2.5 text-center relative overflow-hidden text-lg bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] shadow-[0_8px_25px_rgba(212,175,55,0.3)] hover:-translate-y-1 hover:scale-105 hover:shadow-[0_12px_30px_rgba(212,175,55,0.4)] no-underline">
                        <i className="fas fa-newspaper"></i> عرض كل الأخبار
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default News;