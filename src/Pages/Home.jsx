import React from 'react';
import Hero from '../../../draft/src/Components/Hero/Hero';
import TrandingApps from '../Components/Trandings/TrandingApps';
import { useLoaderData } from 'react-router';

const Home = () => {

    const AllData = useLoaderData();

    return (
        <div>
            <Hero></Hero>
            <TrandingApps AllData={AllData} ></TrandingApps>
        </div>
    );
};

export default Home;