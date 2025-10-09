import React from 'react';
import AppDetails from '../Components/AppDetails';
import { useLoaderData, useParams } from 'react-router-dom';

const AppDetailsPage = () => {

    const AllData = useLoaderData();
    const { id } = useParams();

    return (
        <div>
            <AppDetails AllData={AllData} id={id}></AppDetails>
        </div>
    );
};

export default AppDetailsPage;