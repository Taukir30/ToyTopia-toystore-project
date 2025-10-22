import React from 'react';
import navLogo from '../assets/logo.png'
import { FaSquareFacebook, FaSquarePinterest, FaSquareXTwitter } from 'react-icons/fa6';
import { FaYoutubeSquare } from 'react-icons/fa';


const Footer = () => {
    return (
            <footer className="bg-gray-100 py-10 px-5 md:px-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-gray-700">
                    {/* Brand Section */}
                    <div>
                        <div className="flex flex-col items-center space-x-2 mb-4">
                            <img src={navLogo} alt="ToyShop Logo" className="w-50"   />
                            <h2 className="text-2xl font-bold text-[#d82b4b]">
                                Toy<span className="text-blue-600">Topia</span>
                                <span className="text-yellow-500">.Com</span>
                            </h2>
                        </div>
                        <p className="text-sm">
                            toytopia.com is a popular online toy store in Bangladesh, offering a
                            wide range of toys for kids.
                        </p>
                        <div className="flex space-x-3 mt-5">
                            <a href="#" className="bg-red-600 text-white p-2 rounded">
                                <FaSquareFacebook />
                            </a>
                            <a href="#" className="bg-blue-500 text-white p-2 rounded">
                                <FaSquareXTwitter />
                            </a>
                            <a href="#" className="bg-pink-600 text-white p-2 rounded">
                                <FaSquarePinterest />
                            </a>
                            <a href="#" className="bg-red-500 text-white p-2 rounded">
                                <FaYoutubeSquare />
                            </a>
                        </div>
                    </div>
                    {/* Shop */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Shop</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-blue-600">
                                    Cart
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-blue-600">
                                    Checkout
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-blue-600">
                                    Track Order
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* Menu */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Menu</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-blue-600">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-blue-600">
                                    Contact
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-blue-600">
                                    My Account
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-blue-600">
                                    Blog
                                </a>
                            </li>
                        </ul>
                    </div>
                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
                        <p className="text-sm mb-3">Get informed by joining our newsletter.</p>
                        <form className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="grow p-2 outline-none text-sm"
                            />
                            <button className="bg-blue-700 text-white px-4 py-2 text-sm hover:bg-blue-800">
                                SUBSCRIBE
                            </button>
                        </form>
                    </div>
                </div>
                <div className="border-t border-gray-300 mt-10 pt-5 text-center text-sm text-gray-600">
                    © 2025 Toyshop reserved. All rights. Brand of ET Tech Limited | Designed
                    &amp; developed by ET Tech Limited
                </div>
            </footer>
    );
};

export default Footer;