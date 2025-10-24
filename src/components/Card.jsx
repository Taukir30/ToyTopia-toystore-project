import React from 'react';
import { FcRating } from "react-icons/fc";
import { Link } from 'react-router';

const Card = ({ popularToy }) => {

    // console.log(popularToy)
    return (
        <div>
            <div className="card border border-gray-300 shadow-sm" >
                <div className='p-3'>
                    <div className='w-full h-[200px] bg-cover rounded-md p-1' style={{ backgroundImage: `url(${popularToy.pictureURL})` }}>
                        {
                            popularToy.isPopular && <div className="badge bg-[#ED3F27] rounded-2xl text-xs text-white">Popular</div>
                        }
                    </div>
                </div>
                <div className="card-body flex flex-col items-center justify-center p-1">
                    <h2 className="card-title">
                        {popularToy.toyName}
                    </h2>
                    <div>
                        <div className="badge bg-[#FF7601] rounded-2xl text-xs text-white"><FcRating ></FcRating>Ratings: {popularToy.rating}</div>
                        <p className='text-center text-xs my-2'>Ratings: {popularToy.availableQuantity}</p>
                        <p className='text-center text-sm my-1 font-bold'>$ {popularToy.price}</p>
                    </div>
                    <div className="card-actions justify-end w-full">
                        <Link to={`/details/${popularToy.toyId}`} className='btn w-full text-[#FF7601] rounded-md'>View More</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Card;