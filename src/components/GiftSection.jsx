import React from 'react';
import MyContainer from './MyContainer';
import giftPhoto from '../assets/gift.jpg';

const GiftSection = () => {
    return (
        <div className='bg-[#fff5ec]'>
            <MyContainer>
                <div className='relative w-full h-[400px] bg-cover bg-center rounded-2xl' style={{ backgroundImage: `url(${giftPhoto})` }}>

                            <div className="max-w-md absolute bottom-0 left-15 bg-[#fff5ec]/90 rounded-t-2xl p-5">
                                <h1 className="mb-5 text-5xl font-bold">Send As Gift</h1>
                                <p className="mb-5">
                                    Make their day extra special! Use our 'Send as Gift' service, and we'll take care of the rest. We will professionally gift-wrap your chosen toy and ship it directly to any delivery address you provide. 
                                </p>
                                <button className="btn btn-primary">Order Now</button>
                            </div>

                </div>
            </MyContainer>
        </div>
    );
};

export default GiftSection;