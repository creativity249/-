
import React from 'react';

interface SkeletonLoaderProps {
    type?: 'job' | 'news' | 'story';
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ type = 'job' }) => {
    if (type === 'news') {
        return (
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 animate-pulse">
                <div className="h-64 bg-gray-200"></div>
                <div className="p-8">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-full mb-5"></div>
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-6"></div>
                    <div className="h-10 bg-gray-200 rounded-full w-32"></div>
                </div>
            </div>
        );
    }
    
    if (type === 'story') {
        return (
             <div className="bg-white rounded-2xl p-8 text-center shadow-lg border border-gray-100 animate-pulse">
                <div className="w-32 h-32 rounded-full mx-auto mb-6 bg-gray-200"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
            </div>
        );
    }

    // Default: job card skeleton
    return (
        <div className="bg-white rounded-2xl p-8 shadow-lg border-t-4 border-gray-200 animate-pulse">
            <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gray-200 rounded-xl mr-4"></div>
                <div className="flex-1">
                    <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
            </div>
            <div className="h-6 bg-gray-200 rounded w-full mb-5"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-6"></div>
            <div className="flex items-center mb-6 gap-5">
                <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                <div className="h-5 bg-gray-200 rounded w-1/3"></div>
            </div>
            <div className="h-12 bg-gray-200 rounded-xl w-full"></div>
        </div>
    );
};

export default SkeletonLoader;
