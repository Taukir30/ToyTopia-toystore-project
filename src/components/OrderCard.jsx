import React from 'react';
import { Title } from 'react-head';

const OrderCard = ({ myToy }) => {
    console.log(myToy)
    return (
        <div>
            <Title>{`ToyTopia | Toy History`}</Title>
            <div className='flex justify-between items-center bg-white p-3 rounded-md border border-[#F3A26D]'>
                <div className='flex gap-2 sm:gap-5 items-center'>

                    <img className='h-20 w-20 rounded-md border border-gray-300' src={myToy.pictureURL} alt="app" />
                    <div className='flex flex-col gap-1 md:gap-3'>
                        <h3 className='font-semibold'>{myToy.toyName}</h3>
                        <div className='flex gap-1 sm:gap-3'>
                            <span className='badge px-1 md:px-3 text-success text-xs'>$ {myToy.price} </span>
                            
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default OrderCard;