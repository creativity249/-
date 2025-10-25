import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Job } from '@/types';
import { getJobsData } from '@/services/mockApiService';
import SkeletonLoader from '@/components/common/SkeletonLoader';

const JobCard: React.FC<{ job: Job }> = ({ job }) => (
    <div className="bg-white rounded-2xl p-8 shadow-lg border-t-4 border-[#1e6fa9] transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden hover:-translate-y-4 hover:scale-105 hover:shadow-2xl" data-aos="fade-up">
        <div className="flex items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-blue-50 rounded-xl flex items-center justify-center mr-4 text-[#1a5333] text-2xl shadow-md transition-transform duration-300">
                <i className={`fa ${job.logo}`}></i>
            </div>
            <div>
                <h4 className="font-bold text-gray-800 text-lg">{job.company}</h4>
                <p className="text-gray-500 text-sm">{job.category}</p>
            </div>
        </div>
        <h3 className="text-xl font-extrabold mb-5 text-[#1a5333] leading-snug">{job.title}</h3>
        <div className="flex flex-wrap items-center mb-6 text-gray-600 text-base gap-x-5 gap-y-2">
            <span className="flex items-center gap-2"><i className="fas fa-map-marker-alt text-[#2e8b57]"></i> {job.location}</span>
            <span className="flex items-center gap-2"><i className="fas fa-clock text-[#2e8b57]"></i> {job.type}</span>
        </div>
        <Link to={`/jobs/${job.id}`} className="w-full block text-center py-3.5 px-4 font-bold text-lg rounded-xl bg-gradient-to-r from-[#1e6fa9] to-[#2a8fce] text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 no-underline">
            تفاصيل وتقديم
        </Link>
    </div>
);

const Jobs: React.FC = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filter, setFilter] = useState('جميع الوظائف');
    const filters = ['جميع الوظائف', 'التقنية', 'المالية', 'الصحية', 'التعليمية'];

    useEffect(() => {
        const fetchJobs = async () => {
            setIsLoading(true);
            const data = await getJobsData();
            setJobs(data);
            setIsLoading(false);
        };
        fetchJobs();
    }, []);

    const filteredJobs = filter === 'جميع الوظائف' ? jobs.slice(0, 6) : jobs.filter(job => job.category === filter);

    return (
        <section className="py-24 bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
            <div className="container w-[90%] max-w-7xl mx-auto px-5">
                <div className="flex flex-col md:flex-row justify-between items-center mb-14 gap-5" data-aos="fade-in">
                    <h2 className="text-center md:text-right text-4xl md:text-5xl text-[#1a5333] font-extrabold">أحدث فرص العمل</h2>
                    <div className="flex flex-wrap justify-center gap-2.5">
                        {filters.map(f => (
                            <button key={f} onClick={() => setFilter(f)} className={`py-2 px-5 rounded-full font-semibold transition-all duration-300 ${filter === f ? 'bg-[#1a5333] text-white' : 'bg-white text-gray-700 shadow-sm'}`}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {isLoading ? (
                        Array.from({ length: 6 }).map((_, index) => <SkeletonLoader key={index} type="job" />)
                    ) : (
                        filteredJobs.map(job => (
                            <JobCard key={job.id} job={job} />
                        ))
                    )}
                </div>
                <div className="text-center mt-14" data-aos="fade-up">
                    <Link to="/jobs" className="py-4 px-10 rounded-full cursor-pointer font-bold transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] inline-flex items-center justify-center gap-2.5 text-center relative overflow-hidden text-lg bg-transparent text-[#1a5333] border-2 border-[#1a5333] hover:bg-[#1a5333] hover:text-white no-underline">
                        <i className="fas fa-briefcase"></i> عرض كل الوظائف
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Jobs;