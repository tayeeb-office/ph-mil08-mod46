import React from 'react';
import { FaArrowDown } from 'react-icons/fa';
import { MdOutlineStar } from 'react-icons/md';


const InstalledApp = ({ data, removeApp }) => {

    const { image, title, ratingAvg, downloads, size, id } = data;

    const UnInstallHandel = (id) => {
        const installedIDs = JSON.parse(localStorage.getItem("installList"));
        const updatedIDs = installedIDs.filter(ID => ID !== id);
        localStorage.setItem("installList", JSON.stringify(updatedIDs));
    }


    return (
        <div className='bg-white'>

            <div className='p-[16px] my-[16px] rounded-[4px]' >

                <div className='flex flex-col md:flex-row md:justify-between md:items-center gap-2'>

                    <div className='flex gap-4 items-center ' >
                        <img className=' w-[80px] h-[80x]' src={image} alt="App Icon" />
                        <div>
                            <p className='pb-[15px] font-bold text-[18px]'>{title}</p>
                            <div className="flex gap-2">
                                <div className=" text-[#00D390] flex items-center"><FaArrowDown />{downloads}</div>
                                <div className="text-[#FF8811] flex items-center"><MdOutlineStar />{ratingAvg}</div>
                                <p className='text-[#627382]'>{size} MB</p>
                            </div>
                        </div>
                    </div>

                    <button onClick={() => removeApp(id)} class="btn btn-accent text-[white]">Uninstall</button>
                </div>

            </div>
        </div>
    );
};

export default InstalledApp;