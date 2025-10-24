import React, { useEffect, useState } from 'react';
import { Link, useLoaderData, useOutletContext, useParams } from 'react-router';
import MyContainer from '../components/MyContainer';
import noProduct from '../assets/toyNotFound.jpg'
import { toast } from 'react-toastify';
import { Title, Meta } from 'react-head';

const Details = () => {

    const { id } = useParams();

    const {orders, setOrders} = useOutletContext();

    const [toyDetails, setToyDetails] = useState(null);

    const toys = useLoaderData();
    // console.log(toys)
    
    useEffect(() => {

        const filteredToy = toys.find(toy => toy.toyId == id);
        // console.log(filteredToys)
        setToyDetails(filteredToy);

    }, [toys, id]);

    
    const handleTry = (e) => {
        e.preventDefault()
        const name = e.target.name.value;
        const email = e.target.email.value;
        setOrders([...orders, toyDetails.toyId ]);
        console.log(toyDetails.toyId);

        toast(`Order Successful! Name: ${name} Email: ${email}`);
    }

    if (!toyDetails) {
        return (
            <>
                <div className='flex flex-col justify-center items-center gap-5 my-5'>
                    <img className='py-5 h-[200px]' src={noProduct} alt="" />
                    <h2 className='text-2xl font-bold'>OPPS!! Product NOT FOUND</h2>
                    <p className='text-sm text-gray-600'>The Product you are requesting is not found on our system.  please try other product</p>
                    <Link to='/' className='btn btn-primary'>Go Back!</Link>
                </div>
            </>
        )
    }

    return (
        <div className='bg-[#fff5ec] py-10'>
            <Title>{`ToyTopia | ${toyDetails.toyName}`}</Title>
            <MyContainer>
                <div className="hero py-5 w-[92%] mx-auto">
                    <div className="hero-content flex-col lg:flex-row gap-10 w-full">
                        <img src={toyDetails.pictureURL} className="w-[250px] sm:w-auto max-w-xs rounded-lg shadow-2xl" />
                        <div className='w-full'>
                            <div className='flex flex-col gap-5  border-b border-gray-200'>
                                <h1 className="text-3xl font-bold playFair"> {toyDetails.toyName}</h1>
                                <p className='text-gray-600 font-semibold '>
                                    Seller : <span className='text-[#632EE3]'>{toyDetails.sellerName}</span>
                                </p>
                            </div>
                            <span className='text-xs'>{toyDetails.sellerEmail}</span>

                            <div className='flex flex-col md:flex-row gap-10 my-5'>

                                <div className='flex flex-col gap-2'>
                                    {/* <img className='w-[25px]' src='' alt="" /> */}
                                    <span className='text-xs text-gray-600'>Price</span>
                                    <h2 className='text-3xl font-extrabold'> $ {toyDetails.price} </h2>
                                </div>
                                <div className='flex flex-col gap-2'>
                                    {/* <img className='w-[25px]' src='' alt="" /> */}
                                    <span className='text-xs text-gray-600'>Ratings</span>
                                    <h2 className='text-3xl font-extrabold uppercase'> {toyDetails.rating} </h2>
                                </div>
                                <div className='flex flex-col gap-2'>
                                    {/* <img className='w-[25px]' src='' alt="" /> */}
                                    <span className='text-xs text-gray-600'>Available Quantity</span>
                                    <h2 className='text-3xl font-extrabold'> {toyDetails.availableQuantity} units </h2>
                                </div>

                            </div>
                            <div className="badge bg-[#FF7601] rounded-2xl text-xs text-white"> {toyDetails.subCategory}</div>


                            <div className='pt-5'>
                                <h2 className='text-xl font-bold'>Description</h2>
                                <p className='my-2 text-gray-500 text-justify'> {toyDetails.description} </p>
                            </div>

                            <div className='py-2'>
                                <h2 className='text-base font-bold mb-1'>Try Now</h2>
                                <div>
                                    <form onSubmit={handleTry} className='flex flex-col md:flex-row gap-3'>
                                        <input type="text" className='input' placeholder='Name' name="name" id="" />
                                        <input type="email" className='input' placeholder='Email' name="email" id="" />
                                        <button  className={`btn btn-primary hover:bg-[#FF8811] hover:border-[#FF8811]`}>Try Now</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </MyContainer>
        </div>
    );
};

export default Details;