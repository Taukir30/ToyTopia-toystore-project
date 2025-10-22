import React from 'react';
import Slider from '../components/Slider';
import PopularToys from '../components/PopularToys';
import GiftSection from '../components/GiftSection';
import WhyUs from '../components/WhyUs';

const Home = () => {
    
    return (
        <div>
            <section>
                <Slider></Slider>
            </section>
            <section>
                <PopularToys></PopularToys>
            </section>
            <section className='gift-section'>
                <GiftSection></GiftSection>
            </section>
            <section>
                <WhyUs></WhyUs>
            </section>
        </div>
    );
};

export default Home;