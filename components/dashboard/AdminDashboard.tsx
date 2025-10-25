import React, { useState, useEffect } from 'react';
import { getAllGraduates, getAllEmployers, getAllFunders } from '@/services/mockApiService';
import { exportUsersToPdf } from '@/utils/pdfExporter';
import type { User } from '@/types';

const AdminDashboard: React.FC = () => {
    const [graduates, setGraduates] = useState<User[]>([]);
    const [employers, setEmployers] = useState<User[]>([]);
    const [funders, setFunders] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const [gradData, empData, funData] = await Promise.all([
                getAllGraduates(),
                getAllEmployers(),
                getAllFunders()
            ]);
            setGraduates(gradData);
            setEmployers(empData);
            setFunders(funData);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    const handleExportGraduates = () => {
        const columns = [
            { header: 'الولاية', dataKey: 'state' as keyof User },
            { header: 'سنة التخرج', dataKey: 'graduationYear' as keyof User },
            { header: 'الجامعة', dataKey: 'university' as keyof User },
            { header: 'التخصص', dataKey: 'major' as keyof User },
            { header: 'البريد الإلكتروني', dataKey: 'email' as keyof User },
            { header: 'الاسم', dataKey: 'firstName' as keyof User },
        ];
        exportUsersToPdf(graduates, columns, 'registered-graduates.pdf', 'قائمة الخريجين المسجلين');
    };

    const handleExportEmployers = () => {
         const columns = [
            { header: 'مجال العمل', dataKey: 'industry' as keyof User },
            { header: 'البريد الإلكتروني', dataKey: 'email' as keyof User },
            { header: 'اسم الشركة', dataKey: 'companyName' as keyof User },
        ];
        exportUsersToPdf(employers, columns, 'registered-employers.pdf', 'قائمة أصحاب العمل المسجلين');
    };

    const handleExportFunders = () => {
        const columns = [
            { header: 'الاهتمامات الاستثمارية', dataKey: 'investmentInterests' as keyof User },
            { header: 'نوع الممول', dataKey: 'funderType' as keyof User },
            { header: 'البريد الإلكتروني', dataKey: 'email' as keyof User },
            { header: 'اسم الممول', dataKey: 'funderName' as keyof User },
        ];
        exportUsersToPdf(funders, columns, 'registered-funders.pdf', 'قائمة الممولين المسجلين');
    };
    
    const StatCard: React.FC<{title: string, count: number, onExport: () => void, icon: string}> = ({title, count, onExport, icon}) => (
        <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col justify-between">
            <div>
                <i className={`fas ${icon} text-3xl text-[#1e6fa9] mb-3`}></i>
                <h3 className="text-xl font-bold text-gray-800">{title}</h3>
                <p className="text-4xl font-extrabold text-[#1a5333] my-2">{count}</p>
            </div>
            <button onClick={onExport} disabled={count === 0} className="w-full mt-4 py-2 px-4 bg-gradient-to-br from-[#d4af37] to-[#e6c158] text-[#1a5333] font-semibold rounded-lg shadow-md hover:-translate-y-0.5 transition-transform disabled:opacity-50 disabled:cursor-not-allowed">
                <i className="fas fa-file-pdf mr-2"></i>
                تصدير PDF
            </button>
        </div>
    );

    return (
        <div className="bg-gray-100 p-8 rounded-2xl shadow-inner mb-12 border">
            <h2 className="text-3xl font-bold text-[#1a5333] mb-6 flex items-center gap-3 border-b pb-4">
                <i className="fas fa-cogs text-[#d4af37]"></i>
                لوحة تحكم المسؤول
            </h2>
            {isLoading ? (
                <div className="text-center text-lg"><i className="fas fa-spinner fa-spin mr-2"></i> جاري تحميل بيانات المستخدمين...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <StatCard title="الخريجين المسجلين" count={graduates.length} onExport={handleExportGraduates} icon="fa-user-graduate" />
                    <StatCard title="أصحاب العمل" count={employers.length} onExport={handleExportEmployers} icon="fa-building" />
                    <StatCard title="الممولين المسجلين" count={funders.length} onExport={handleExportFunders} icon="fa-hand-holding-usd" />
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;