import React, { useState, useEffect } from 'react';
import type { SuccessStory } from '@/types';
import { getSuccessStories } from '@/services/mockApiService';
import SkeletonLoader from '@/components/common/SkeletonLoader';

const StoryCard: React.FC<{ story: SuccessStory, delay: number }> = ({ story, delay }) => (
    <div className="bg-white rounded-2xl p-8 text-center shadow-lg transition-all duration-400 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] relative overflow-hidden border border-gray-100 hover:-translate-y-5 hover:scale-105 hover:shadow-2xl h-full" data-aos="fade-up" data-aos-delay={delay}>
        <img src={story.image} alt={story.name} className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-[#d4af37] shadow-md" />
        <h3 className="text-xl font-bold text-[#1a5333] mb-2">{story.name}</h3>
        <p className="text-[#d4af37] font-semibold mb-4">{story.role}</p>
        <p className="text-gray-600 leading-7 relative">
            <i className="fas fa-quote-right absolute -top-2 right-0 text-3xl text-gray-200 -z-0"></i>
            <span className="relative z-10">{story.story}</span>
        </p>
    </div>
);

const SuccessStories: React.FC = () => {
    const [stories, setStories] = useState<SuccessStory[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStories = async () => {
            setIsLoading(true);
            const data = await getSuccessStories();
            setStories(data);
            setIsLoading(false);
        }
        fetchStories();
    }, []);

    return (
        <section className="py-24 bg-white">
            <div className="container w-[90%] max-w-7xl mx-auto px-5" data-aos="fade-up">
                <h2 className="text-center mb-20 relative text-4xl md:text-5xl text-[#1a5333] font-extrabold after:content-[''] after:absolute after:-bottom-5 after:left-1/2 after:-translate-x-1/2 after:w-32 after:h-[5px] after:bg-gradient-to-r after:from-[#1a5333] after:to-[#d4af37] after:rounded-md" data-aos="fade-down">
                    خريجون نجحوا معنا... قصص تُلهمك
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                     {isLoading ? (
                        Array.from({ length: 3 }).map((_, index) => <SkeletonLoader key={index} type="story" />)
                    ) : (
                        stories.map((story, index) => (
                            <StoryCard key={story.id} story={story} delay={index * 100} />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default SuccessStories;