import React from 'react';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import Services from '@/components/home/Services';
import Jobs from '@/components/home/Jobs';
import SuccessStories from '@/components/home/SuccessStories';
import News from '@/components/home/News';
import Newsletter from '@/components/home/Newsletter';

const MainPage: React.FC = () => {
    return (
        <>
            <Hero />
            <Stats />
            <Services />
            <Jobs />
            <SuccessStories />
            <News />
            <Newsletter />
        </>
    );
};

export default MainPage;