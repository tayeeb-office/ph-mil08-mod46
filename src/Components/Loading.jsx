import React from 'react';
import logo from '../assets/logo.png';

const Loading = () => {
    return (
        <div className='flex justify-center items-center bg-[#F5F5F5] py-40'>
            <p className='text-[#627382] flex gap-0.5 text-5xl md:text-[96px] font-bold '>L <span><img className='w-[50px] h-[50px] md:w-[96px] md:h-[96px] animate-spin' src={logo} alt="logo" /></span>ading...</p>
        </div>
    );
};

export default Loading;