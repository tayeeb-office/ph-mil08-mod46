import React, { Suspense } from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../Components/Footer';
import Loading from '../Components/Loading'

const Root = () => {
    return (
        <div className='inter'>
            <Navbar></Navbar>
            <Suspense fallback={<Loading></Loading>}>
                <Outlet></Outlet>
            </Suspense>
            <Footer></Footer>
        </div>
    );
};

export default Root;