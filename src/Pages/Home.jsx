import React from 'react';
import Hero from '../Components/Hero';
import TrandingApps from '../Components/Trandings/TrandingApps';
import { useLoaderData } from 'react-router-dom';

const Home = () => {

    const AllTrendData = useLoaderData();

    return (
        <div>
            <Hero></Hero>
            <TrandingApps AllTrendData={AllTrendData} ></TrandingApps>
        </div>
    );
};

export default Home;