import React from 'react';
import { Link } from 'react-router';

const Register = () => {
    return (
        <div className="hero py-15">
            <div className="hero-content flex-col min-w-[360px]">
                <div className="text-center lg:text-left">
                    <h1 className="text-4xl font-bold">Register!</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input" placeholder="Password" />
                            <button className="btn btn-neutral mt-4">Login</button>
                        </fieldset>
                        <div className='flex'><p>Already have an account? <Link to='/auth/login' className="text-red-600 hover:cursor-pointer">Login</Link></p> </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;