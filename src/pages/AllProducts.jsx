import React from 'react';
import { useLoaderData } from 'react-router';
import Card from '../components/Card';
import MyContainer from '../components/MyContainer';
import { Title } from 'react-head';

const AllProducts = () => {

    const toys = useLoaderData();


    return (
        <div className='bg-[#fff5ec] py-20'>
            <Title>{`ToyTopia | All Toys`}</Title>
            <MyContainer>
                <h2 className='text-2xl text-center text-[#00809D] font-bold mb-5'>All Products</h2>

                <div className="card-holder grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {
                        toys.map( popularToy => <Card key={popularToy.toyId} popularToy={popularToy}></Card> )
                    }
                </div>
            </MyContainer>
        </div>
    );
};

export default AllProducts;