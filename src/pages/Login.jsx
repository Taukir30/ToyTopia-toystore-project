import React, { use, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate, useOutletContext } from 'react-router';
import { AuthContext } from '../provider/AuthContext';
import { IoEyeOutline } from 'react-icons/io5';
import { LuEyeClosed } from 'react-icons/lu';
import { toast } from 'react-toastify';
import { Title } from 'react-head';

const Login = () => {

    const [passToggle, setPassToggle] = useState(false);

    const { logInUser, googleLogin } = use(AuthContext);

    const {email, setEmail} = useOutletContext();
    // console.log(email)

    const location = useLocation();

    const navigate = useNavigate();

    //password toggle function
    const handleToggle = (e) => {
        e.preventDefault();
        setPassToggle(!passToggle);
    }

    const handleLogIn = (e) => {
        e.preventDefault()

        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        // console.log(email, password)

        logInUser(email, password)
            .then( result => {
                // console.log(result.user);
                toast(`${result.user.displayName}, Log In Successful !`);
                form.reset();
                navigate(`${location.state? location.state : "/"}`);
            })
            .catch( error => {
                toast.error(error.message);
                // console.log(error)
            })
    }

    const handleGoogleLogin = (e) => {
        e.preventDefault();
        googleLogin()
            .then( ()=>{
                toast(`Successfully loged in with google !`);
                navigate(`${location.state? location.state : "/"}`);
            })
            .catch()
    }

    return (

        <div className="hero py-5">
            <Title>{`ToyTopia | Login`}</Title>
            <div className="hero-content flex-col min-w-[360px]">
                <div className="text-center lg:text-left">
                    <h1 className="text-4xl font-bold">Login now!</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl my-5">
                    <div className="card-body">
                        <form onSubmit={handleLogIn}>
                            <fieldset className="fieldset">
                                {/* email */}
                                <label className="label">Email</label>
                                <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" name='email' required className="input" placeholder="Email" />
                                {/* password */}
                                <div className='relative'>
                                    <label className="label">Password</label>
                                    <input type={passToggle ? "text" : "password"} required name='password' className="input" placeholder="Password" />
                                    {/* toggle button */}
                                    <button onClick={handleToggle} className='absolute top-8 right-3'>{passToggle ? <IoEyeOutline size={15} /> : <LuEyeClosed />}</button>
                                </div>

                                <div><Link to='/auth/resetPassword' className="link link-hover">Forgot password?</Link></div>

                                <button className="btn btn-neutral mt-4">Log In</button>
                            </fieldset>
                        </form>
                        <span className='text-center'>OR</span>
                        <button onClick={handleGoogleLogin} className='btn btn-outline btn-secondary w-full'><FcGoogle size={20} /> Login with Google</button>
                        <div className='flex'><p>New to our site? <Link to='/auth/register' className="text-red-600 hover:cursor-pointer">Register</Link></p> </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Login;