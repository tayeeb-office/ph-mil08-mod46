import React from 'react';
import { FaLinkedinIn } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import logo from '../assets/logo.png'

const Footer = () => {
    return (
         <div>
                    
                     <footer className=" bg-[#001931] text-white ">
                        <div className='md:max-w-[1440px]  md:mx-auto flex flex-col md:flex-row p-10 gap-[30px] md:gap-[105px] '>
                            <nav className='gap-[16px] w-[200px] md:w-[350px]'>
                            <a className="flex items-center text-xl"><img className='h-[40px]' src={logo} alt="logo" /> <span className='ml-[5px]'>HERO.IO</span></a>
                        </nav>
                        <nav className=' w-[160px] flex flex-col gap-[20x]'>
                            <h6 className="text-[18px] font-semibold ">Company</h6>
                            <a className="link link-hover mt-[12px]">About Us</a>
                            <a className="link link-hover mt-[12px]">Our Mission</a>
                            <a className="link link-hover mt-[12px]">Contact US</a>
                        </nav>
                        <nav className=' w-[160px] flex flex-col gap-[20x]'>
                            <h6 className="text-[18px] font-semibold">Services</h6>
                            <a className="link link-hover mt-[12px]">Products & Services</a>
                            <a className="link link-hover mt-[12px]">Customer Stories</a>
                            <a className="link link-hover mt-[12px]">Download Apps</a>
                        </nav>
                        <nav className='w-[160px] flex flex-col gap-[20x]'>
                            <h6 className="text-[18px] font-semibold">Information</h6>
                            <a className="link link-hover mt-[12px] ">Privacy Policy</a>
                            <a className="link link-hover mt-[12px]">Terms & Conditions</a>
                            <a className="link link-hover mt-[12px]">Join Us</a>
                        </nav>
                        <nav className=' w-[220px] flex flex-col'>
                            <h6 className="text-[18px] font-semibold mb-[12px]">Social Links</h6>
                            <div className='flex flex-row gap-[20x]' >
                            <div className='bg-white text-[#001931] rounded-full p-[3px] w-[22px] h-[22px] mr-[16px]'>
                                <a className="link link-hover   "><FaXTwitter /></a>
                            </div>
                            <div className='bg-white text-[#001931] rounded-full p-[3px] w-[22px] h-[22px]'>
                                <a className="link link-hover   "><FaLinkedinIn /></a>
                            </div>
                            <div className='bg-white text-[#001931] rounded-full p-[3px] w-[22px] h-[22px] ml-[16px]'>
                                <a className="link link-hover   "><FaFacebookF /> </a>
                            </div>
                            </div>
                        </nav>
                        </div>
                    
                    </footer>
        
                    <footer className="footer sm:footer-horizontal footer-center  bg-[#001931] text-white ">
                        <aside>
                            <p className='md:w-[1440px] mx-auto border-t border-t-gray-600 p-[30px] '>Copyright © 2025 - All right reserved</p>
                        </aside>
                    </footer>
                    
                </div>
    );
};

export default Footer;