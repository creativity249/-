import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Job } from '@/types';
import { getJobById } from '@/services/mockApiService';
import { useApplication } from '@/contexts/ApplicationContext';
import ApplyModal from '@/components/common/ApplyModal';

const JobDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [job, setJob] = useState<Job | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { applyForJob, isJobApplied } = useApplication();
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            if (id) {
                setIsLoading(true);
                const data = await getJobById(Number(id));
                setJob(data);
                setIsLoading(false);
            }
        };
        window.scrollTo(0, 0);
        fetchJob();
    }, [id]);
    
    const hasAlreadyApplied = job ? isJobApplied(job.id) : false;

    const handleApplySubmit = (cvFile: File) => {
        if (!job) return;
        
        applyForJob(job, cvFile);
    };


    if (isLoading) {
        return <div className="flex items-center justify-center min-h-[60vh] text-2xl"><i className="fas fa-spinner fa-spin mr-2"></i> جاري تحميل تفاصيل الوظيفة...</div>;
    }

    if (!job) {
        return (
            <div className="text-center py-40 min-h-[60vh]">
                <h1 className="text-4xl font-bold mb-4">الوظيفة غير موجودة</h1>
                <p className="text-lg mb-8">عفواً، لم نتمكن من العثور على الوظيفة التي تبحث عنها.</p>
                <Link to="/jobs" className="py-3 px-6 bg-[#1a5333] text-white rounded-lg no-underline">العودة إلى صفحة الوظائف</Link>
            </div>
        );
    }
    
    return (
        <>
            <section className="bg-gradient-to-br from-[#1a5333] to-[#1e6fa9] text-white pt-40 pb-20">
                <div className="container w-[90%] max-w-5xl mx-auto px-5 text-center">
                    <p className="text-xl mb-2">{job.category}</p>
                    <h1 className="text-5xl font-extrabold mb-4">{job.title}</h1>
                     <div className="flex flex-wrap items-center justify-center text-lg gap-x-6 gap-y-2">
                        <span className="flex items-center gap-2"><i className="fas fa-building text-[#d4af37]"></i> {job.company}</span>
                        <span className="flex items-center gap-2"><i className="fas fa-map-marker-alt text-[#d4af37]"></i> {job.location}</span>
                        <span className="flex items-center gap-2"><i className="fas fa-clock text-[#d4af37]"></i> {job.type}</span>
                    </div>
                </div>
            </section>
            <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-5xl mx-auto px-5 grid lg:grid-cols-3 gap-12">
                   <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-md">
                       <h2 className="text-3xl font-bold text-[#1a5333] mb-6">الوصف الوظيفي</h2>
                       <p className="text-lg text-gray-700 leading-relaxed mb-6">هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
                       <h3 className="text-2xl font-bold text-[#1a5333] mb-4">المسؤوليات الرئيسية</h3>
                       <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed space-y-2 mb-6">
                           <li>تطوير وصيانة تطبيقات الويب باستخدام React.js.</li>
                           <li>التعاون مع فرق متعددة التخصصات لتحديد وتصميم وشحن ميزات جديدة.</li>
                           <li>كتابة كود نظيف وقابل للصيانة.</li>
                           <li>تحسين أداء التطبيقات.</li>
                       </ul>
                        <h3 className="text-2xl font-bold text-[#1a5333] mb-4">المؤهلات المطلوبة</h3>
                       <ul className="list-disc list-inside text-lg text-gray-700 leading-relaxed space-y-2">
                           <li>خبرة لا تقل عن سنتين في تطوير الواجهات الأمامية.</li>
                           <li>إتقان قوي لـ JavaScript و React.js.</li>
                           <li>فهم جيد لـ HTML5 و CSS3.</li>
                           <li>القدرة على العمل بشكل مستقل وضمن فريق.</li>
                       </ul>
                   </div>
                   <aside className="lg:col-span-1">
                       <div className="bg-white p-8 rounded-lg shadow-md sticky top-32">
                            <div className="flex items-center mb-6">
                                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mr-4 text-[#1a5333] text-2xl">
                                    <i className={`fa ${job.logo}`}></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800 text-lg">{job.company}</h4>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                disabled={hasAlreadyApplied}
                                className="w-full p-4 font-bold text-lg rounded-xl bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:-translate-y-0"
                            >
                                {hasAlreadyApplied ? (
                                    <><i className="fas fa-check-circle mr-2"></i> تم التقديم</>
                                ) : (
                                    <><i className="fas fa-paper-plane mr-2"></i> قدم الآن</>
                                )}
                            </button>
                       </div>
                   </aside>
                </div>
            </section>
            
            {job && (
                 <ApplyModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSubmit={handleApplySubmit}
                    jobTitle={job.title}
                />
            )}
        </>
    );
}

export default JobDetailsPage;