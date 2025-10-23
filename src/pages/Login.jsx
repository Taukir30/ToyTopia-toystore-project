import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link } from 'react-router';

const Login = () => {
    return (

        <div className="hero py-15">
            <div className="hero-content flex-col min-w-[360px]">
                <div className="text-center lg:text-left">
                    <h1 className="text-4xl font-bold">Login now!</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" className="input" placeholder="Password" />
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Login</button>
                        </fieldset>
                        <span className='text-center'>OR</span>
                        <button className='btn btn-outline btn-secondary w-full'><FcGoogle size={20} /> Login with Google</button>
                        <div className='flex'><p>New to our site? <Link to='/auth/register' className="text-red-600 hover:cursor-pointer">Register</Link></p> </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Login;