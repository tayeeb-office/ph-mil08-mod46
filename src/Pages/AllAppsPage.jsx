import React from 'react';
import { useLoaderData } from 'react-router';
import AllApps from '../Components/AllApps/AllApps';

const AllAppsPage = () => {

    const AllData = useLoaderData();

    return (
        <div>
            <AllApps AllData={AllData} ></AllApps>
        </div>
    );
};

export default AllAppsPage;