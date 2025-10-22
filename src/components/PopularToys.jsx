import React, { useEffect, useState } from 'react';
import MyContainer from './MyContainer';
import { useLoaderData } from 'react-router';
import Card from './Card';

const PopularToys = () => {

    const [popularToys, setPopularToys] = useState([]);

    const toys = useLoaderData();
    // console.log(toys)
    useEffect( () => {
        
        const filteredToys = toys.filter( toy => toy.isPopular == true );
        // console.log(filteredToys)
        setPopularToys(filteredToys);

    }, [toys])

    return (
        <div className='bg-[#fff5ec] py-12'>
            <MyContainer>
                <h2 className='text-3xl text-center text-[#00809D] font-bold'>Popular Toys</h2>

                <div className="card-holder grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 my-5">
                    {
                        popularToys.map( popularToy => <Card key={popularToy.toyId} popularToy={popularToy}></Card> )
                    }
                </div>
            </MyContainer>
        </div>
    );
};

export default PopularToys;