import React, { Suspense,useState, useEffect } from 'react';
import Loading from '../Loading'
import InstalledApp from './InstalledApp';

    const InstalledApps = ({ InstalledAppsData }) => {

    const [installedApps, setInstalledApps] = useState([]);

    useEffect(() => {
        const installedIDs = JSON.parse(localStorage.getItem("installList")) || [];
        const filteredApps = InstalledAppsData.filter(app => installedIDs.includes(app.id));
        setInstalledApps(filteredApps);
    }, [InstalledAppsData]);

    const removeApp = (AppID) => {
        const storedID = JSON.parse(localStorage.getItem("installList")) || [];
        const updatedID = storedID.filter(id => id !== AppID);
        localStorage.setItem("installList", JSON.stringify(updatedID));
        setInstalledApps(update => update.filter(app => app.id !== AppID));
    } 
    return (
        <div>

            <Suspense fallback={<Loading></Loading>}>

                <div className=' w-[350px] md:w-[1300px] mx-auto py-[80px] div ' >
                            {
                            installedApps.map( (data) => <InstalledApp data={data} key={data.id} removeApp={removeApp}></InstalledApp> )
                            }
                </div>

            </Suspense>
            
        </div>
    );
};

export default InstalledApps;