import React, { Suspense, useState } from 'react';
import AllApp from './AllApp';

const AllApps = ({ AllAppsData }) => {


    const [search, setSearch] = useState("");

    const filteredApps = search ? AllAppsData.filter(app => 
        app.title.toLowerCase().includes(search.toLowerCase())) : AllAppsData;


    return (
        <div className='bg-[#F5F5F5] py-[80px]'>

            <p className='font-bold text-[48px] text-center pb-[16px]'>Our All Applications</p>
            <p className='text-[#627382] text-center pb-[40px] w-[350px] md:w-full mx-auto'>Explore All Apps on the Market developed by us. We code for Millions</p>
            
            <div className=' w-[350px] md:w-[1350px] mx-auto py-[24px] flex justify-between items-center'>

                <p className='font-bold text-[24px]' > <span>( {AllAppsData.length} )</span> Apps Found</p>

                <label className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input onChange={(e) => setSearch(e.target.value)} type="search" required placeholder="Search" />
                </label>

            </div>

            <Suspense fallback={<span className="loading loading-spinner text-primary"></span>} >

                <div className=' w-[350px] md:w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-2 pb-[40px]'>
                    {
                        filteredApps.map((data) => <AllApp data={data} key={data.id} ></AllApp>)
                    }
                </div>

            </Suspense>

        </div>
    );
};

export default AllApps;