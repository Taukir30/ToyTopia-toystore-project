import React from 'react';
import navLogo from '../assets/logo.png'
import userIcon from '../assets/usericon.png'
import { Link, NavLink } from 'react-router';

const Navbar = () => {

    const navItems = <>
                        <li><NavLink to='/'>Home</NavLink></li>                        
                        <li><NavLink to='/profile'>My Profile</NavLink></li>
                        <li><NavLink to='/allproducts'>All Products</NavLink></li>
                    </>

    return (
        <div className='bg-[#FCECDD]'>
            <div className="navbar w-[90%] mx-auto ">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            { navItems }
                        </ul>
                    </div>
                    <Link to='/' className=""><img className='w-20 md:w-25' src={navLogo} alt="" /></Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {navItems}
                    </ul>
                </div>
                <div className="navbar-end gap-3">
                    <img className='w-10' src={userIcon} alt="" />
                    <Link to='/auth/login' className="btn">Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;