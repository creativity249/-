import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import type { User } from '@/types';
import { sudanStates } from '@/constants';

const FunderDashboard: React.FC = () => {
    const { user } = useAuth();
    // Mock data for funding applicants
    const mockApplicants: (User & { projectTitle: string })[] = [
        { id: 101, firstName: 'علي', lastName: 'حسن', email: 'a@a.com', type: 'graduate', state: 'الخرطوم', university: 'جامعة الخرطوم', graduationYear: 2022, projectTitle: 'منصة لبيع المنتجات الزراعية' },
        { id: 102, firstName: 'مريم', lastName: 'إبراهيم', email: 'b@b.com', type: 'graduate', state: 'الجزيرة', university: 'جامعة الجزيرة', graduationYear: 2023, projectTitle: 'تطبيق لتوصيل الطلبات' },
        { id: 103, firstName: 'يوسف', lastName: 'صالح', email: 'c@c.com', type: 'graduate', state: 'الخرطوم', university: 'جامعة السودان', graduationYear: 2022, projectTitle: 'مركز لتعليم البرمجة للأطفال' },
        { id: 104, firstName: 'هبة', lastName: 'عثمان', email: 'd@d.com', type: 'graduate', state: 'البحر الأحمر', university: 'جامعة البحر الأحمر', graduationYear: 2023, projectTitle: 'مشروع سياحي بيئي' },
    ];
    
    const filterOptions = ["الكل", ...sudanStates];

    const [filterState, setFilterState] = useState(user?.funderState || 'الكل');

    const filteredApplicants = filterState === 'الكل' 
        ? mockApplicants 
        : mockApplicants.filter(app => app.state === filterState);

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h2 className="text-3xl font-bold text-[#1a5333] flex items-center gap-3">
                    <i className="fas fa-lightbulb text-[#d4af37]"></i>
                    طالبي التمويل
                </h2>
                <div>
                     <label htmlFor="stateFilter" className="block mb-1 text-sm font-semibold text-gray-600">فلترة حسب الولاية:</label>
                     <select id="stateFilter" value={filterState} onChange={(e) => setFilterState(e.target.value)} className="p-2 border rounded bg-white">
                         {filterOptions.map(s => <option key={s} value={s}>{s}</option>)}
                     </select>
                </div>
            </div>

            {filteredApplicants.length > 0 ? (
                <div className="space-y-4">
                    {filteredApplicants.map(applicant => (
                        <div key={applicant.id} className="border p-4 rounded-lg bg-gray-50">
                            <h3 className="font-bold text-xl text-gray-800">{applicant.projectTitle}</h3>
                            <p className="font-semibold text-gray-700">مقدم من: {applicant.firstName} {applicant.lastName}</p>
                            <div className="text-sm text-gray-500 mt-2 flex flex-wrap gap-x-4 gap-y-1">
                                <span><i className="fas fa-university mr-1"></i> {applicant.university} ({applicant.graduationYear})</span>
                                <span><i className="fas fa-map-marker-alt mr-1"></i> {applicant.state}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                     <p className="text-gray-600 text-lg">لا يوجد طالبي تمويل في الولاية المحددة حالياً.</p>
                </div>
            )}
        </div>
    );
}

export default FunderDashboard;