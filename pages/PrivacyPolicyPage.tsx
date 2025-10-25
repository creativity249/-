import React from 'react';
import PageHeader from '@/components/common/PageHeader';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <>
            <PageHeader
                title="سياسة الخصوصية"
                subtitle="نحن ملتزمون بحماية خصوصيتك وأمان بياناتك."
            />
            <section className="py-24 bg-white">
                <div className="container w-[90%] max-w-4xl mx-auto px-5 prose lg:prose-xl text-right">
                    <h2>1. جمع المعلومات</h2>
                    <p>نقوم بجمع المعلومات التي تقدمها عند التسجيل في المنصة، مثل الاسم والبريد الإلكتروني والمؤهلات التعليمية.</p>
                    
                    <h2>2. استخدام المعلومات</h2>
                    <p>تستخدم المعلومات التي نجمعها لتوفير خدماتنا وتحسينها، وللتواصل معك بشأن الفرص الوظيفية والتدريبية.</p>

                     <h2>3. مشاركة المعلومات</h2>
                    <p>نحن لا نشارك معلوماتك الشخصية مع أطراف ثالثة دون موافقتك، باستثناء ما يقتضيه القانون.</p>
                    
                    <p>... محتوى سياسة الخصوصية الكامل يوضع هنا ...</p>
                </div>
            </section>
        </>
    );
};

export default PrivacyPolicyPage;