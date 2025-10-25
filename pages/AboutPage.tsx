import React from 'react';
import PageHeader from '@/components/common/PageHeader';

const AboutPage: React.FC = () => {
    // Scroll to top on component mount
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <PageHeader
                title="عن الجهاز القومي لتشغيل الخريجين"
                subtitle="بناء جسور بين الخريجين وسوق العمل لمستقبل مشرق في السودان."
            />
            
            <section className="py-24 bg-white">
                <div className="container w-[90%] max-w-5xl mx-auto px-5 text-center" data-aos="fade-up">
                    <h2 className="text-4xl font-extrabold text-[#1a5333] mb-6">من نحن؟ جسركم نحو المستقبل</h2>
                    <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                        في قلب وطننا النابض بالحياة، تأسس الجهاز القومي لتشغيل الخريجين كمنارة أمل وطموح. نحن لسنا مجرد هيئة حكومية، بل نحن شركاء في رحلة كل خريج نحو تحقيق ذاته. نؤمن بأن طاقة الشباب هي الوقود الحقيقي لنهضة السودان، ومن هنا، نمد جسوراً متينة تصل بين مخرجات التعليم الأكاديمي ومتطلبات سوق العمل المتجددة، صانعين من كل قصة تخرج بداية لقصة نجاح مهني تلهم الأجيال.
                    </p>
                </div>
            </section>

             <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-5xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
                     <div className="text-center md:order-2" data-aos="fade-left">
                        <i className="fas fa-eye text-8xl text-[#1e6fa9] animate-float"></i>
                    </div>
                    <div className="md:order-1" data-aos="fade-right">
                        <h2 className="text-3xl font-bold text-[#1a5333] mb-4">رؤيتنا: وطن يزدهر بسواعد شبابه</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            نتطلع إلى سودانٍ رائد، حيث لا تكون البطالة عائقاً أمام الشباب، بل يصبح كل خريج عنصراً فاعلاً في عجلة التنمية. رؤيتنا هي بناء اقتصاد معرفي متنوع ومستدام، قائم على كوادر وطنية مؤهلة ومبتكرة تقود مسيرة التقدم والازدهار.
                        </p>
                    </div>
                </div>
            </section>

             <section className="py-24 bg-white">
                <div className="container w-[90%] max-w-5xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
                    <div className="text-center" data-aos="fade-right">
                        <i className="fas fa-bullseye text-8xl text-[#d4af37] animate-float"></i>
                    </div>
                    <div data-aos="fade-left">
                        <h2 className="text-3xl font-bold text-[#1a5333] mb-4">رسالتنا: تمكين، تأهيل، تشغيل</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                           نلتزم بتصميم وتنفيذ مبادرات شاملة ترتكز على ثلاثة محاور رئيسية: <strong>التمكين</strong> عبر دعم ريادة الأعمال وتمويل المشاريع الواعدة، و<strong>التأهيل</strong> من خلال برامج تدريبية متطورة تصقل المهارات وتواكب متطلبات العصر، و<strong>التشغيل</strong> عبر خلق شراكات استراتيجية مع القطاعين العام والخاص لتوفير فرص عمل لائقة ومستدامة.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-7xl mx-auto px-5" data-aos="fade-up">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-[#1a5333] mb-4">أهدافنا الاستراتيجية</h2>
                        <p className="text-lg text-gray-600">نعمل وفق خطة واضحة لتحقيق تأثير ملموس ومستدام</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Goal Card 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl" data-aos="zoom-in" data-aos-delay="100">
                            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-chart-line text-4xl text-[#1a5333]"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">خفض معدلات البطالة</h3>
                            <p className="text-gray-600">تقليص نسبة البطالة بين الخريجين بشكل سنوي عبر توفير آلاف الفرص الوظيفية الجديدة.</p>
                        </div>
                        {/* Goal Card 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl" data-aos="zoom-in" data-aos-delay="200">
                             <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-100 to-sky-100 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-graduation-cap text-4xl text-[#1e6fa9]"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">سد الفجوة المعرفية</h3>
                            <p className="text-gray-600">مواءمة المهارات الأكاديمية مع الاحتياجات الفعلية لسوق العمل من خلال برامج تدريبية متخصصة.</p>
                        </div>
                        {/* Goal Card 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl" data-aos="zoom-in" data-aos-delay="300">
                             <div className="w-20 h-20 mx-auto bg-gradient-to-br from-amber-100 to-yellow-100 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-lightbulb text-4xl text-[#d4af37]"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">دعم ريادة الأعمال</h3>
                            <p className="text-gray-600">تحفيز ثقافة الابتكار وتشجيع الخريجين على تأسيس مشاريعهم الخاصة عبر التمويل والتوجيه.</p>
                        </div>
                        {/* Goal Card 4 */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl" data-aos="zoom-in" data-aos-delay="400">
                             <div className="w-20 h-20 mx-auto bg-gradient-to-br from-red-100 to-rose-100 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-seedling text-4xl text-red-600"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">تحقيق التنمية المستدامة</h3>
                            <p className="text-gray-600">المساهمة الفعالة في تحقيق أهداف التنمية المستدامة من خلال تمكين الشباب اقتصادياً واجتماعياً.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AboutPage;