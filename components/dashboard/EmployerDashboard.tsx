import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import type { Job } from '@/types';

const EmployerDashboard: React.FC = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [newJob, setNewJob] = useState({
        title: '',
        qualifications: '',
        location: '',
        duration: '30' // Default duration in days
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewJob(prev => ({ ...prev, [name]: value }));
    };

    const handleAddJob = (e: React.FormEvent) => {
        e.preventDefault();
        const postedDate = new Date();
        const expiryDate = new Date();
        expiryDate.setDate(postedDate.getDate() + parseInt(newJob.duration));

        const jobToAdd: Job = {
            id: Date.now(),
            title: newJob.title,
            qualifications: newJob.qualifications,
            location: newJob.location,
            company: user?.companyName || 'شركة غير محددة',
            postedBy: user?.id,
            postedDate: postedDate.toISOString(),
            expiryDate: expiryDate.toISOString(),
            type: 'دوام كامل', // Default value
            category: 'متنوع', // Default value
            logo: 'fa-building', // Default value
        };
        setJobs(prev => [jobToAdd, ...prev]);
        setShowForm(false);
        setNewJob({ title: '', qualifications: '', location: '', duration: '30' });
    };

     const inputStyles = "w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all";

     return (
        <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[#1a5333] flex items-center gap-3">
                    <i className="fas fa-tasks text-[#1e6fa9]"></i>
                    إدارة الوظائف الشاغرة
                </h2>
                <button onClick={() => setShowForm(!showForm)} className="py-2 px-5 bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] font-semibold rounded-lg shadow-md hover:-translate-y-0.5 transition-transform">
                    <i className={`fas ${showForm ? 'fa-times' : 'fa-plus'} mr-2`}></i>
                    {showForm ? 'إلغاء' : 'أضف وظيفة جديدة'}
                </button>
            </div>
            
            {showForm && (
                <form onSubmit={handleAddJob} className="bg-gray-50 p-6 rounded-lg border mb-8 space-y-4">
                    <h3 className="text-xl font-bold text-gray-700">تفاصيل الوظيفة الجديدة</h3>
                     <div>
                        <label htmlFor="title" className="block mb-2 font-semibold text-gray-700">المسمى الوظيفي</label>
                        <input type="text" name="title" value={newJob.title} onChange={handleInputChange} required className={inputStyles}/>
                    </div>
                    <div>
                        <label htmlFor="qualifications" className="block mb-2 font-semibold text-gray-700">المؤهلات المطلوبة</label>
                        <textarea name="qualifications" value={newJob.qualifications} onChange={handleInputChange} required className={inputStyles}></textarea>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                           <label htmlFor="location" className="block mb-2 font-semibold text-gray-700">الموقع</label>
                           <input type="text" name="location" value={newJob.location} onChange={handleInputChange} required className={inputStyles}/>
                        </div>
                        <div>
                           <label htmlFor="duration" className="block mb-2 font-semibold text-gray-700">مدة عرض الإعلان</label>
                           <select name="duration" value={newJob.duration} onChange={handleInputChange} className={`${inputStyles} bg-white`}>
                               <option value="7">أسبوع واحد</option>
                               <option value="14">أسبوعين</option>
                               <option value="30">شهر واحد</option>
                           </select>
                        </div>
                    </div>
                    <button type="submit" className="py-2 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors">نشر الوظيفة</button>
                </form>
            )}

            <h3 className="text-2xl font-bold text-gray-800 mb-4">وظائفي المنشورة ({jobs.length})</h3>
            {jobs.length > 0 ? (
                <div className="space-y-4">
                    {jobs.map(job => (
                         <div key={job.id} className="border p-4 rounded-lg bg-gray-50 flex justify-between items-center">
                            <div>
                               <h4 className="font-bold text-lg text-gray-800">{job.title}</h4>
                               <p className="text-gray-600"><i className="fas fa-map-marker-alt mr-2"></i>{job.location}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">
                                    ينتهي في: {new Date(job.expiryDate!).toLocaleDateString('ar-EG')}
                                </p>
                            </div>
                         </div>
                    ))}
                </div>
            ) : (
                 <div className="text-center py-12">
                     <p className="text-gray-600 text-lg">لم تقم بنشر أي وظائف بعد.</p>
                </div>
            )}
        </div>
    );
}
export default EmployerDashboard;