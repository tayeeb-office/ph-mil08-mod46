import React, { Suspense } from 'react';
import AllApp from './AllApp';
import Loading from '../Loading'

const AllApps = ({AllAppsData}) => {
    return (
        <div className='bg-[#F5F5F5]'>
                    <p className='font-bold text-[48px] text-center pt-[80px] pb-[16px]'>Our All Applications</p>
                    <p className='text-[#627382] text-center pb-[40px] w-[350px] md:w-full mx-auto'>Explore All Apps on the Market developed by us. We code for Millions</p>
                    
                    <Suspense fallback={<Loading></Loading>} >

                        <div className=' w-[350px] md:w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-2 pb-[40px]'>
                            {
                            AllAppsData.map( (data) => <AllApp data={data} key={data.id} ></AllApp> )
                            }
                        </div>

                    </Suspense>

                </div>
    );
};

export default AllApps;