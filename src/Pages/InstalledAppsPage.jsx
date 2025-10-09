import React from 'react';
import { useLoaderData } from 'react-router-dom';
import InstalledApps from '../Components/Installed Apps/InstalledApps';

const InstalledAppsPage = () => {

    const InstalledAppsData = useLoaderData();

    return (
        <div className='bg-[#F5F5F5]'>
            <InstalledApps InstalledAppsData={InstalledAppsData}></InstalledApps>
        </div>
    );
};

export default InstalledAppsPage;