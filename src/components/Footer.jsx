import React from 'react';
import navLogo from '../assets/logo.png'
import { FaSquareFacebook, FaSquarePinterest, FaSquareXTwitter } from 'react-icons/fa6';
import { FaYoutubeSquare } from 'react-icons/fa';
import { Link } from 'react-router';


const Footer = () => {
    return (
            <footer className="bg-[#9B7EBD] py-10 px-5 md:px-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-gray-700">
                    {/* Brand Section */}
                    <div>
                        <div className="flex flex-col items-center space-x-2 mb-4">
                            <img src={navLogo} alt="ToyShop Logo" className="w-50"   />
                            <h2 className="text-2xl font-bold text-[#d82b2b]">
                                Toy<span className="text-blue-600">Topia</span>
                                <span className="text-yellow-500">.Com</span>
                            </h2>
                        </div>
                        <p className="text-sm text-black">
                            toytopia.com is a popular online toy store in Bangladesh, offering a
                            wide range of toys for kids.
                        </p>
                        <div className="flex space-x-3 mt-5">
                            <a  className="bg-red-600 text-white p-2 rounded">
                                <FaSquareFacebook />
                            </a>
                            <a  className="bg-blue-500 text-white p-2 rounded">
                                <FaSquareXTwitter />
                            </a>
                            <a  className="bg-pink-600 text-white p-2 rounded">
                                <FaSquarePinterest />
                            </a>
                            <a  className="bg-red-500 text-white p-2 rounded">
                                <FaYoutubeSquare />
                            </a>
                        </div>
                    </div>
                    {/* Shop */}
                    <div className='text-black'>
                        <h3 className="text-lg font-semibold mb-4">Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a  className="hover:text-blue-600">
                                    Terms & Conditions
                                </a>
                            </li>
                            <li>
                                <a  className="hover:text-blue-600">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a  className="hover:text-blue-600">
                                    Our Blog
                                </a>
                            </li>
                            <li>
                                <a  className="hover:text-blue-600">
                                    Join Us
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* Menu */}
                    <div className='text-black'>
                        <h3 className="text-lg font-semibold mb-4 ">Menu</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to='/' className="hover:text-blue-600">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to='/allproducts' className="hover:text-blue-600">
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link to='/profile' className="hover:text-blue-600">
                                   My Profile
                                </Link>
                            </li>
                            <li>
                                <Link to='/mytoys' className="hover:text-blue-600">
                                    My Toys
                                </Link>
                            </li>
                        </ul>
                    </div>
                    {/* Newsletter */}
                    <div className='text-black'>
                        <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
                        <p className="text-sm mb-3">Get informed by joining our newsletter.</p>
                        <form className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="grow p-2 outline-none text-sm w-[100px]"
                            />
                            <button className="bg-blue-700 text-white w-[90px] px-1 py-2 text-sm hover:bg-blue-800">
                                SUBSCRIBE
                            </button>
                        </form>
                    </div>
                </div>
                <div className="border-t border-gray-300 mt-10 pt-5 text-center text-black text-sm">
                    © 2025 ToyTopia reserved. All rights. Brand of TA Tech Limited | Designed
                    &amp; developed by TA Tech Limited
                </div>
            </footer>
    );
};

export default Footer;