import React from 'react';
import { FaGithub } from "react-icons/fa";
import logo from '../assets/logo.png';
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><NavLink to={'/'}>Home</NavLink></li>
                            <li><NavLink to={'/allapps'}>Apps</NavLink></li>
                            <li><NavLink to={'/installedapps'}>Installation</NavLink></li>
                            
                        </ul>
                    </div>
                    <a className="btn btn-ghost text-xl md:ml-[80px]"><img className='h-[40px]' src={logo} alt="logo" /> <span className='text-transparent bg-clip-text bg-gradient-to-br from-[#632EE3] to-[#9F62F2]'>HERO.IO</span></a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li><NavLink to={'/'}>Home</NavLink></li>
                        <li><NavLink to={'/allapps'}>Apps</NavLink></li>
                        <li><NavLink to={'/installedapps'}>Installation</NavLink></li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a href='https://github.com/tayeeb-office/ph-mil08-mod46' className="btn btn-primary bg-gradient-to-br from-[#632EE3] to-[#9F62F2] mr-[10px] md:mr-[80px]"><FaGithub />Contribute</a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;