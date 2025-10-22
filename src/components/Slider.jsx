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
                        <img
                            src={puzzle}
                            alt="Toy 1"
                            className="w-full h-100 object-cover "
                        />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img
                            src={friends}
                            alt="Toy 2"
                            className="w-full h-100 object-cover "
                        />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img
                            src={train}
                            alt="Toy 3"
                            className="w-full h-100 object-cover "
                        />
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    );
};

export default Slider;