import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../components/Footer';
import { ToastContainer } from 'react-toastify';
import Loading from '../components/Loading';

const HomeLayout = () => {

    const [email, setEmail] = useState('');
    const [orders, setOrders] = useState([]);
    
    const { state } = useNavigation();

    return (
        <div>
            <header>
                <Navbar></Navbar>
            </header>
            <main className='bg-[#fff5ec]'>
                { state == "loading" ? <Loading></Loading> : <Outlet context={{email, setEmail, orders, setOrders}}></Outlet>}
            </main>
            <footer>
                <Footer></Footer>
            </footer>
            <ToastContainer />
        </div>
    );
};

export default HomeLayout;