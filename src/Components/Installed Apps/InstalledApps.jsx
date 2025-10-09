import React, { Suspense, useState, useEffect } from 'react';
import InstalledApp from './InstalledApp';
import { FaAngleDown } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';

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
        toast("App Uninstalled");

    }

    const sortBySize = (order) => {
        const sorted = [...installedApps].sort((a, b) => {
            if (order === "asc") return a.size - b.size; 
            else return b.size - a.size;                
        });

        setInstalledApps(sorted); }

        return (
            <div className='bg-[#F5F5F5] py-[80px]' >

                <p className='font-bold text-[48px] text-center pb-[16px]'>Your Installed Apps</p>
                <p className='text-[#627382] text-center pb-[40px] w-[350px] md:w-full mx-auto'>Explore All Trending Apps on the Market developed by us</p>
                
                <div className=' w-[350px] md:w-[1300px] mx-auto pt-[16px] flex justify-between items-center'>

                    <p className='font-bold text-[24px]' > <span>( {installedApps.length} )</span> Apps Found</p>

                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn m-1">Sort By Size <FaAngleDown /></div>
                        <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                            <li><a onClick={() => sortBySize("desc")}>Large to small</a></li>
                            <li ><a onClick={() => sortBySize("asc")}>Small to large</a></li>
                        </ul>
                    </div>

                </div>

                <Suspense fallback={<span className="loading loading-spinner text-primary"></span>}>

                    <div className=' w-[350px] md:w-[1300px] mx-auto pb-[80px] ' >
                        {
                            installedApps.map((data) => <InstalledApp data={data} key={data.id} removeApp={removeApp}></InstalledApp>)
                        }
                    </div>

                </Suspense>
                <ToastContainer />

            </div>
        );
    };

    export default InstalledApps;