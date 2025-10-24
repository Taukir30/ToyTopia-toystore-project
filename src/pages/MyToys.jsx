import React, { useEffect, useState } from 'react';
import { useLoaderData, useOutletContext } from 'react-router';
import MyContainer from '../components/MyContainer';
import OrderCard from '../components/OrderCard';

const MyToys = () => {

    const {orders} = useOutletContext();

    const [myToys, setMyToys] = useState([]);

    const toys = useLoaderData();

    useEffect(() => {
    
            const filteredToys = toys.filter(toy => orders.includes(toy.toyId));
            // console.log(filteredToys)
            setMyToys(filteredToys);
    
        }, [orders, toys]);


    // console.log(myToys)
    return (
        <div className='py-5'>
            <MyContainer>
                <h1 className='text-center font-bold text-2xl'>My Tried Toys</h1>
                {
                    myToys.length == 0 && <h2 className='text-center my-5'>No Purchase History Found!</h2>
                }
                <div className='flex flex-col gap-3 p-5'>
                    {
                        myToys.map( myToy => <OrderCard key={myToy.toyId} myToy={myToy}></OrderCard>)
                    }
                </div>
            </MyContainer>
        </div>
    );
};

export default MyToys;