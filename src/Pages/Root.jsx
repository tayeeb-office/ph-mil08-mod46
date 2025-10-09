import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet, useNavigation } from 'react-router-dom';
import Footer from '../Components/Footer';

const Root = () => {

const nav = useNavigation();
  const isBusy = nav.state === 'loading' || nav.state === 'submitting';

    return (
        <div className='inter'>
            <Navbar></Navbar>
                 {isBusy ? (<div className="min-h-[40vh] flex items-center justify-center">
                                <span className="loading loading-spinner loading-lg text-primary" />
                           </div>) : ( <Outlet />)}
            <Footer></Footer>
        </div>
    );
};

export default Root;