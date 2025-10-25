import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { NewsArticle } from '@/types';
import { getNewsData } from '@/services/mockApiService';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import PageHeader from '@/components/common/PageHeader';

const NewsCard: React.FC<{ article: NewsArticle }> = ({ article }) => (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] border border-gray-100 hover:-translate-y-4 hover:scale-105 hover:shadow-2xl group" data-aos="fade-up">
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


const NewsListPage: React.FC = () => {
    const [news, setNews] = useState<NewsArticle[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            setIsLoading(true);
            const data = await getNewsData();
            setNews(data);
            setIsLoading(false);
        };
        window.scrollTo(0, 0);
        fetchNews();
    }, []);

    return (
        <>
            <PageHeader 
                title="الأخبار والفعاليات"
                subtitle="تابع آخر مستجدات وأخبار الجهاز القومي لتشغيل الخريجين."
            />
            <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-7xl mx-auto px-5">
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {isLoading ? (
                            Array.from({ length: 6 }).map((_, index) => <SkeletonLoader key={index} type="news" />)
                        ) : (
                            news.map(article => (
                                <NewsCard key={article.id} article={article} />
                            ))
                        )}
                    </div>
                </div>
            </section>
        </>
    );
};

export default NewsListPage;