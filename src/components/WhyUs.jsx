import React from 'react';
import MyContainer from './MyContainer';
import { Headset, RefreshCw, ShieldCheck, Truck } from 'lucide-react';

const WhyUs = () => {
    return (
        <div className='bg-[#fff5ec] py-20'>
            <MyContainer>

                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Why Shop With Us?
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-gray-600">
                        We provide the best for you and your family.
                    </p>
                </div>

                {/* Features Container */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
                    <div className="grid grid-cols-1 divide-y divide-gray-100 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4 lg:divide-x">

                        <div className='flex flex-col items-center p-8 text-center'>
                            <div className="mb-4">
                                <Truck size={40} className="text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Free Delivery
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                Free shipping on all orders over $50
                            </p>
                        </div>

                        <div className='flex flex-col items-center p-8 text-center'>
                            <div className="mb-4">
                                <RefreshCw size={40} className="text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Return Policy
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                Easy 30-day returns and exchanges
                            </p>
                        </div>

                        <div className='flex flex-col items-center p-8 text-center'>
                            <div className="mb-4">
                                <Headset size={40} className="text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                24/7 Support
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                Get help whenever you need it. We are always online
                            </p>
                        </div>

                        <div className='flex flex-col items-center p-8 text-center'>
                            <div className="mb-4">
                                <ShieldCheck size={40} className="text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Secure Payment
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                100% secure checkout and payments
                            </p>
                        </div>

                    </div>
                </div>

            </MyContainer>
        </div>
    );
};

export default WhyUs;