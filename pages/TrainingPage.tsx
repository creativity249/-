import React, { useState, useEffect } from 'react';
import { getTrainingCourses } from '@/services/mockApiService';
import type { TrainingCourse } from '@/types';
import SkeletonLoader from '@/components/common/SkeletonLoader';
import TrainingModal from '@/components/common/TrainingModal';
import { useApplication } from '@/contexts/ApplicationContext';
import PageHeader from '@/components/common/PageHeader';

const CourseCard: React.FC<{ course: TrainingCourse, onRegisterClick: (course: TrainingCourse) => void, isRegistered: boolean }> = ({ course, onRegisterClick, isRegistered }) => (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] border border-gray-100 hover:-translate-y-4 hover:scale-105 hover:shadow-2xl group" data-aos="fade-up">
        <div className="h-56 overflow-hidden relative">
            <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
        </div>
        <div className="p-6">
            <p className="text-sm text-[#2e8b57] font-semibold mb-2">{course.category}</p>
            <h3 className="text-xl font-bold mb-3 text-[#1a5333] leading-snug">{course.title}</h3>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <div className="flex justify-between items-center text-gray-500 text-sm mb-5">
                <span><i className="fas fa-user-tie mr-2"></i>{course.instructor}</span>
                <span><i className="fas fa-clock mr-2"></i>{course.duration}</span>
            </div>
            <button 
                onClick={() => onRegisterClick(course)} 
                disabled={isRegistered} 
                className="w-full py-3 px-4 font-bold text-lg rounded-xl bg-gradient-to-r from-[#1e6fa9] to-[#2a8fce] text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:-translate-y-0"
            >
                {isRegistered ? 'تم التسجيل' : 'سجل الآن'}
            </button>
        </div>
    </div>
);

const TrainingPage: React.FC = () => {
    const [courses, setCourses] = useState<TrainingCourse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState<TrainingCourse | null>(null);
    const { registerForCourse, isCourseRegistered } = useApplication();

    useEffect(() => {
        const fetchCourses = async () => {
            setIsLoading(true);
            const data = await getTrainingCourses();
            setCourses(data);
            setIsLoading(false);
        };
        window.scrollTo(0, 0);
        fetchCourses();
    }, []);

    const handleRegisterClick = (course: TrainingCourse) => {
        setSelectedCourse(course);
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setSelectedCourse(null);
    };

    const handleModalSubmit = () => {
        if (selectedCourse) {
            registerForCourse(selectedCourse);
        }
    };

    return (
        <>
            <PageHeader 
                title="التدريب والتأهيل"
                subtitle="طور مهاراتك وانضم إلى برامجنا التدريبية المتخصصة لتلبية احتياجات سوق العمل."
            />
            <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-7xl mx-auto px-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {isLoading ? (
                            Array.from({ length: 4 }).map((_, index) => <SkeletonLoader key={index} type="news" />)
                        ) : (
                            courses.map(course => (
                                <CourseCard 
                                    key={course.id} 
                                    course={course} 
                                    onRegisterClick={handleRegisterClick} 
                                    isRegistered={isCourseRegistered(course.id)}
                                />
                            ))
                        )}
                    </div>
                </div>
            </section>
            {selectedCourse && (
                <TrainingModal
                    isOpen={isModalOpen}
                    onClose={handleModalClose}
                    onSubmit={handleModalSubmit}
                    courseTitle={selectedCourse.title}
                    courseFee={selectedCourse.fee}
                />
            )}
        </>
    );
};

export default TrainingPage;