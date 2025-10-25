import React from 'react';
import { useApplication } from '@/contexts/ApplicationContext';

const GraduateDashboard: React.FC = () => {
    const { applications, registeredCourses } = useApplication();
    
    return (
         <div className="grid lg:grid-cols-2 gap-12">
            {/* Job Applications Section */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold text-[#1a5333] mb-6 flex items-center gap-3">
                    <i className="fas fa-briefcase text-[#1e6fa9]"></i>
                    الوظائف التي قدمت عليها ({applications.length})
                </h2>
                {applications.length > 0 ? (
                    <div className="space-y-4">
                        {applications.map((app, index) => (
                            <div key={index} className="border p-4 rounded-lg bg-gray-50">
                                <h3 className="font-bold text-lg">{app.job.title}</h3>
                                <p className="text-gray-600">{app.job.company}</p>
                                <p className="text-sm text-gray-500 mt-2">
                                    ملف السيرة الذاتية: {app.cvFileName}
                                </p>
                                <p className="text-sm text-gray-500 mt-2">
                                    تاريخ التقديم: {new Date(app.appliedAt).toLocaleDateString('ar-EG')}
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-600 text-center py-8">لم تقدم على أي وظيفة بعد.</p>
                )}
            </div>

            {/* Registered Courses Section */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
                 <h2 className="text-3xl font-bold text-[#1a5333] mb-6 flex items-center gap-3">
                    <i className="fas fa-graduation-cap text-[#d4af37]"></i>
                    دوراتي التدريبية ({registeredCourses.length})
                </h2>
                {registeredCourses.length > 0 ? (
                    <div className="space-y-4">
                        {registeredCourses.map((reg, index) => (
                            <div key={index} className="border p-4 rounded-lg bg-gray-50">
                                <h3 className="font-bold text-lg">{reg.course.title}</h3>
                                <p className="text-gray-600">المدرب: {reg.course.instructor}</p>
                                 <p className="text-sm text-gray-500 mt-2">
                                    تاريخ التسجيل: {new Date(reg.registeredAt).toLocaleDateString('ar-EG')}
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                     <p className="text-gray-600 text-center py-8">لم تسجل في أي دورة تدريبية بعد.</p>
                )}
            </div>
        </div>
    );
}

export default GraduateDashboard;