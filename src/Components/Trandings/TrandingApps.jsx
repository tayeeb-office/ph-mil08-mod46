import React, { Suspense } from 'react';
import TrendApp from '../../../../draft/src/Components/Trending/TrendApp';
import { Link } from 'react-router-dom';

const TrandingApps = ({AllTrendData}) => {
    

    return (
        <div className='bg-[#F5F5F5]'>
                    <p className='font-bold text-[48px] text-center pt-[80px] pb-[16px]'>Trending Apps</p>
                    <p className='text-[#627382] text-center pb-[40px] w-[350px] md:w-full mx-auto'>Explore All Trending Apps on the Market developed by us</p>
                    
                    <Suspense fallback={<span className="loading loading-spinner text-primary"></span>}>

                        <div className=' w-[350px] md:w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-2'>
                            {
                            AllTrendData.map( (data) => <TrendApp data={data} key={data.id}></TrendApp> )
                            }
                        </div>

                    </Suspense>
        
                    <div className='mx-auto text-center py-[40px]'>
        
                            <button className="btn btn-primary bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-center"><Link to={'/allapps'}>Show All</Link></button>
                    
        
                    </div>
                </div>
    );
};

export default TrandingApps;