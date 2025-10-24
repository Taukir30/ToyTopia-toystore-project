import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import puzzle from '../assets/puzzle.jpg'
import friends from '../assets/friends.jpg'
import train from '../assets/train.jpg'

const Slider = () => {
    return (
        <div>
            <div className="w-full mx-auto ">
                <Swiper
                    modules={[ Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    loop={true}
                    className="shadow-md"
                >
                    <SwiperSlide>
                        {/* <img
                            src={puzzle}
                            alt="Toy 1"
                            className="w-full h-100 object-cover "
                        /> */}
                        <div className='w-full h-120 bg-cover bg-center flex item-center' style={{ backgroundImage: `url(${puzzle})` }}>
                            <div className='bg-black/70 rounded p-10 w-[500px] flex items-center'>
                                <h2 className='text-4xl/relaxed tracking-widest font-bold text-[#ffffff]'>
                                    Puzzle Helps Brain Development.
                                </h2>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        {/* <img
                            src={friends}
                            alt="Toy 2"
                            className="w-full h-100 object-cover "
                        /> */}
                        <div className='w-full h-120 bg-cover bg-center flex item-center' style={{ backgroundImage: `url(${friends})` }}>
                            <div className='bg-black/70 rounded p-10 w-[500px] flex items-center'>
                                <h2 className='text-4xl/relaxed tracking-widest font-bold text-[#ffffff]'>
                                    Toys Are Their Friends.
                                </h2>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        {/* <img
                            src={train}
                            alt="Toy 3"
                            className="w-full h-100 object-cover "
                        /> */}
                        <div className='w-full h-120 bg-cover bg-center flex item-center' style={{ backgroundImage: `url(${train})` }}>
                            <div className='bg-black/70 rounded p-10 w-[500px] flex items-center'>
                                <h2 className='text-4xl/relaxed tracking-widest font-bold text-[#ffffff]'>
                                    Let Them Live Their Own World.
                                </h2>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    );
};

export default Slider;