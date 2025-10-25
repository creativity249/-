import React from 'react';

interface PageHeaderProps {
    title: string;
    subtitle: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle }) => {
    return (
        <section className="bg-gradient-to-br from-[#1a5333] to-[#1e6fa9] text-white py-32 text-center">
            <div className="container mx-auto px-5">
                <h1 className="text-5xl font-extrabold mb-4 animate-fadeInUp">{title}</h1>
                <p className="text-xl max-w-2xl mx-auto animate-fadeInUp-2">{subtitle}</p>
            </div>
        </section>
    );
};

export default PageHeader;