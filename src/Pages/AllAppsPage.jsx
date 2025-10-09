import React from 'react';
import { useLoaderData } from 'react-router-dom';
import AllApps from '../Components/AllApps/AllApps';

const AllAppsPage = () => {

    const AllAppsData = useLoaderData();

    return (
        <div>
            <AllApps AllAppsData={AllAppsData} ></AllApps>
        </div>
    );
};

export default AllAppsPage;