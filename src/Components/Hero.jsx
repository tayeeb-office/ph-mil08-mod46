import React from 'react';
import Heroimg from '../assets/hero.png';
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaAppStoreIos } from "react-icons/fa6";

const Hero = () => {
    return (
        <div>
            <div className='pt-[80px] bg-[#F5F5F5]'>
                <p className='font-semibold text-[40px] md:text-[72px] text-center'>We Build <br />  <span className='text-transparent bg-clip-text bg-gradient-to-br from-[#632EE3] to-[#9F62F2]'>Productive</span> Apps</p>
                <p className='text-[#627382] text-center mx-auto w-[360px] md:w-full mt-[16px]'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='mt-[40px] mx-auto text-center'>
                    <a className="btn"
                        href="https://play.google.com/store/apps/"
                        target="_blank"
                        rel="noreferrer"> <IoLogoGooglePlaystore />Google Play</a>
                    <a className="btn"
                        href="https://apps.apple.com/"
                        target="_blank"
                        rel="noreferrer"><FaAppStoreIos /> App Store</a>
                </div>
                <img className='w-[350px] md:w-[780px] mx-auto mt-[40px]' src={Heroimg} alt="HeroImage" />
            </div>
            <div className='bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white '>
                <p className='font-bold text-[22px] md:text-[48px] text-center pt-[80px] pb-[40px] mx-auto '>Trusted by Millions, Built for You</p>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 pb-[80px] w-[350px] md:w-[1110px] mx-auto'>
                    <div className='w-[340px] flex flex-col justify-center items-center gap-4 '>
                        <p >Total Downloads</p>
                        <p className='font-extrabold text-[64px]'>29.6M</p>
                        <p >21% more than last month</p>
                    </div>
                    <div className='w-[340px] flex flex-col justify-center items-center gap-4'>
                        <p >Total Reviews</p>
                        <p className='font-extrabold text-[64px]'>906K</p>
                        <p >46% more than last month</p>
                    </div>
                    <div className='w-[340px] flex flex-col justify-center items-center gap-4'>
                        <p >Active Apps</p>
                        <p className='font-extrabold text-[64px]'>132+</p>
                        <p >31 more will Launch</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Hero;