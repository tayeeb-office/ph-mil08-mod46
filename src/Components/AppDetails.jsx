import React, { useState } from 'react';
import Downloads from '../assets/icon-downloads.png'
import Ratings from '../assets/icon-ratings.png'
import Reviews from '../assets/icon-review.png'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import  {HandelInstallation} from '../Utility/Utility';
import { ToastContainer } from 'react-toastify';

const AppDetails = ({ AllData, id }) => {

    const AppID = parseInt(id);
    const SingleData = AllData.find(singleApp => singleApp.id === AppID);
    const { image, title, companyName, reviews, ratingAvg, downloads, size, ratings, description } = SingleData;

    const [isInstalled, setIsInstalled] = useState(false);
    
    const InstallHandel = (AppID) =>{

        setIsInstalled(AppID);
        
        HandelInstallation(AppID); 
    }
 
    return (
        <div>
            <div className='w-[350px] md:w-[1300px] mx-auto pt-[80px] pb-[40px] border-b border-gray-400'>
                <div className="card card-side bg-base-100 flex flex-col md:flex-row">
                    <figure>
                        <img src={image} alt="App icon" />
                    </figure>
                    <div>
                        <div className="card-body">
                            <h2 className="card-title">{title}</h2>
                            <p>Developed by <span className='text-transparent bg-clip-text bg-gradient-to-br from-[#632EE3] to-[#9F62F2]'>{companyName}</span></p>
                        </div>
                        <div className='card-body grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-10'>
                            <div >
                                <img src={Downloads} alt="" />
                                <p className='text-[#001931]'>Downloads</p>
                                <p className='text-[28px] md:text-[40px] font-extrabold text-[#001931]'>{downloads}</p>
                            </div>
                            <div>
                                <img src={Ratings} alt="" />
                                <p className='text-[#001931]'>Average Ratings</p>
                                <p className='text-[28px] md:text-[40px] font-extrabold text-[#001931]'>{ratingAvg}</p>
                            </div>
                            <div>
                                <img src={Reviews} alt="" />
                                <p className='text-[#001931]' >Total Reviews</p>
                                <p className='text-[28px] md:text-[40px] font-extrabold text-[#001931]'>{reviews}</p>
                            </div>
                        </div>
                        <div className='ml-[25px]'>
                            <button onClick={() => InstallHandel(AppID)}  disabled={isInstalled} className=" btn btn-accent text-white text-[20px]">Install Now ({size} MB)</button>
                        <ToastContainer />
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-[350px] md:w-[1300px] mx-auto pt-[40px] pb-[40px] border-b border-gray-400'>
                <h2 className="font-bold mb-4 text-[24px]">Ratings</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                        data={ratings}
                        layout="vertical"
                        margin={{ top: 10, right: 30, left: 30, bottom: 0 }}
                    >
                        <XAxis type="number" />
                        <YAxis dataKey="name" type="category" />
                        <Tooltip />
                        <Bar dataKey="count" fill="#FF8811" barSize={20} radius={[4, 4, 4, 4]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className='w-[350px] md:w-[1300px] mx-auto pt-[40px] pb-[40px]'>
                <h2 className="font-bold mb-4 text-[24px]">Description</h2>
                <p className='text-[#627382]'>{description}</p>
            </div>
        </div>
    );
};

export default AppDetails;