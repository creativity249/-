import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { NewsArticle } from '@/types';
import { getNewsArticleById } from '@/services/mockApiService';

const NewsArticlePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [article, setArticle] = useState<NewsArticle | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            if (id) {
                setIsLoading(true);
                const data = await getNewsArticleById(Number(id));
                setArticle(data);
                setIsLoading(false);
            }
        };
        window.scrollTo(0, 0);
        fetchArticle();
    }, [id]);

    if (isLoading) {
        return <div className="flex items-center justify-center min-h-[60vh] text-2xl"><i className="fas fa-spinner fa-spin mr-2"></i> جاري تحميل الخبر...</div>;
    }

    if (!article) {
        return (
            <div className="text-center py-40 min-h-[60vh]">
                <h1 className="text-4xl font-bold mb-4">الخبر غير موجود</h1>
                <p className="text-lg mb-8">عفواً، لم نتمكن من العثور على الخبر الذي تبحث عنه.</p>
                <Link to="/news" className="py-3 px-6 bg-[#1a5333] text-white rounded-lg no-underline">العودة إلى صفحة الأخبار</Link>
            </div>
        );
    }

    return (
        <>
            <section className="pt-32 pb-10 bg-gray-50">
                <div className="container w-[90%] max-w-4xl mx-auto px-5">
                    <div className="text-center">
                        <p className="text-lg text-gray-500 mb-4">{article.date}</p>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a5333] mb-8">{article.title}</h1>
                    </div>
                    <img src={article.image} alt={article.title} className="w-full h-auto max-h-[500px] object-cover rounded-2xl shadow-lg mb-12" />
                    <div className="prose lg:prose-xl max-w-none text-gray-800 leading-relaxed text-right">
                        <p>هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
                        <p>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك مولد النص العربى زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع.</p>
                        <blockquote>وهنا يأتي دورنا لنوفر لك كل ما تحتاجه لتحقيق النجاح المهني، من فرص عمل متميزة إلى برامج تدريبية تواكب آخر التطورات.</blockquote>
                        <p>ومن هنا وجب على المصمم أن يضع نصوصا مؤقتة على التصميم ليظهر للعميل الشكل كاملاً، دور مولد النص العربى أن يوفر على المصمم عناء البحث عن نص بديل لا علاقة له بالموضوع الذي يتحدث عنه التصميم فيظهر بشكل لا يليق.</p>
                    </div>
                     <div className="text-center mt-12 pt-8 border-t">
                        <Link to="/news" className="text-[#1a5333] font-semibold text-lg hover:underline">
                            <i className="fas fa-arrow-right ml-2"></i> العودة إلى كل الأخبار
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default NewsArticlePage;