// Fix: Implement the DashboardPage component.
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import UserProfileCard from '@/components/dashboard/UserProfileCard';
import GraduateDashboard from '@/components/dashboard/GraduateDashboard';
import EmployerDashboard from '@/components/dashboard/EmployerDashboard';
import FunderDashboard from '@/components/dashboard/FunderDashboard';
import AdminDashboard from '@/components/dashboard/AdminDashboard';
import PageHeader from '@/components/common/PageHeader';

const DashboardPage: React.FC = () => {
    const { user } = useAuth();
    
    const getWelcomeMessage = () => {
        if (!user) return "لوحة التحكم";
        switch (user.type) {
            case 'graduate':
                return `مرحباً بك، ${user.firstName}!`;
            case 'employer':
                return `مرحباً، ${user.companyName}!`;
            case 'funder':
                return `مرحباً، ${user.funderName}!`;
             case 'admin':
                return `أهلاً بك أيها المسؤول`;
            default:
                return "لوحة التحكم";
        }
    };
    
    const renderDashboardContent = () => {
        if (!user) return null;
        switch (user.type) {
            case 'graduate':
                return <GraduateDashboard />;
            case 'employer':
                return <EmployerDashboard />;
            case 'funder':
                return <FunderDashboard />;
            default:
                return null; // Admin has a separate component
        }
    }

    return (
        <>
            <PageHeader 
                title={getWelcomeMessage()}
                subtitle="هذه هي لوحة التحكم الخاصة بك. يمكنك من هنا متابعة أنشطتك وإدارة حسابك."
            />

            <section className="py-24 bg-gray-50">
                <div className="container w-[90%] max-w-7xl mx-auto px-5">
                    <div data-aos="fade-up">
                        <UserProfileCard />
                    </div>
                    
                    {user?.type === 'admin' && (
                        <div data-aos="fade-up" data-aos-delay="100">
                           <AdminDashboard />
                        </div>
                    )}

                    <div data-aos="fade-up" data-aos-delay="200">
                        {renderDashboardContent()}
                    </div>
                </div>
            </section>
        </>
    );
};

export default DashboardPage;