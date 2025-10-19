import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';

function Root() {
    return (
        <div>
            <Navbar />
            <div>
                <Sidebar />

                <div className='mt-52 ml-52'>
                    <Outlet />
                </div>
            </div>

            <div className='mt-56'>
                <Footer />
            </div>
        </div>
    );
}

export default Root;
