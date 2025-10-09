import React from 'react';
import error from '../assets/error-404.png'
import { Link, NavLink } from "react-router-dom";

const PageNotFound = () => {
    return (
        <div className='inter' >
            <div className='py-[80px] flex flex-col justify-center items-center bg-[#F5F5F5] gap-[16px]'>
                <img className='w-[310px]' src={error} alt="error icon" />
                <h2 className='font-semibold text-[26px] md:text-[48px]'>Oops, page not found!</h2>
                <p className='md:text-[20px] text-[#627382]'>The page you are looking for is not available.</p>
                <button > <Link className="btn btn-primary bg-gradient-to-br from-[#632EE3] to-[#9F62F2]" to='/'>Go Back!</Link></button>
            </div>
        </div>
    );
};

export default PageNotFound;