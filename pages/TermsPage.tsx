import React from 'react';
import PageHeader from '@/components/common/PageHeader';

const TermsPage: React.FC = () => {
    return (
        <>
            <PageHeader 
                title="الشروط والأحكام"
                subtitle="يرجى قراءة الشروط التالية بعناية قبل استخدام المنصة."
            />
            <section className="py-24 bg-white">
                <div className="container w-[90%] max-w-4xl mx-auto px-5 prose lg:prose-xl text-right">
                    <h2>1. مقدمة</h2>
                    <p>مرحبًا بك في منصة الجهاز القومي لتشغيل الخريجين. باستخدامك لهذه المنصة، فإنك توافق على الالتزام بهذه الشروط والأحكام.</p>
                    
                    <h2>2. استخدام المنصة</h2>
                    <p>يجب استخدام المنصة للأغراض المشروعة فقط. يُحظر استخدام المنصة لنشر أي محتوى غير قانوني أو ضار.</p>

                    <h2>3. الملكية الفكرية</h2>
                    <p>جميع المحتويات على هذه المنصة، بما في ذلك النصوص والرسومات والشعارات، هي ملك للجهاز القومي لتشغيل الخريجين ومحمية بموجب قوانين حقوق النشر.</p>

                    <p>... محتوى الشروط والأحكام الكامل يوضع هنا ...</p>
                </div>
            </section>
        </>
    );
};

export default TermsPage;