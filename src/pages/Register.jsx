import React, { use, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { IoEyeOutline } from 'react-icons/io5';
import { LuEyeClosed } from 'react-icons/lu';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthContext';
import { toast } from 'react-toastify';
import { Title } from 'react-head';

const Register = () => {

    const { createUser, setUser, updateUser, googleLogin } = use(AuthContext);

    const [passToggle, setPassToggle] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    //password toggle function
    const handleToggle = (e) => {
        e.preventDefault();
        setPassToggle(!passToggle);
    }

    const handleRegistration = (e) => {
        e.preventDefault()

        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photoUrl = form.photoUrl.value;
        const password = form.password.value;
        // console.log(password)

        setError('');                                               //clearing error

        const passRegEx = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

        if (!passRegEx.test(password)) {                            //verifying password pattern
            setError('Password must contain at least one uppercase, one lowercase and minimum 6 characters !');
            return;
        }

        createUser(email, password)
            .then(result => {
                console.log(result.user);
                setUser(result.user);
                form.reset()
                toast('Registered Successfully !');

                //update username and photo
                const userProfile = { displayName: name, photoURL: photoUrl };

                updateUser(result.user, userProfile).then().catch();

                navigate("/auth/login");
            })
            .catch(error => {
                console.log(error);
                toast(error);
            })
    }

    const handleGoogleLogin = (e) => {
        e.preventDefault();
        googleLogin()
            .then(() => {
                toast(`Successfully loged in with google !`);
                navigate("/");
            })
            .catch()
    }

    return (
        <div className="hero py-5">
            <Title>{`ToyTopia | Register`}</Title>
            <div className="hero-content flex-col min-w-[360px]">
                <div className="text-center lg:text-left my-5">
                    <h1 className="text-4xl font-bold">Register New Account</h1>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mb-5">
                    <div className="card-body">
                        <form onSubmit={handleRegistration}>
                            <fieldset className="fieldset">
                                {/* name */}
                                <label className="label">Name</label>
                                <input type="text" required name='name' className="input" placeholder="Name" />
                                {/* email */}
                                <label className="label">Email</label>
                                <input type="email" required name='email' className="input" placeholder="Email" />
                                {/* email */}
                                <label className="label">Photo URL</label>
                                <input type="text" name='photoUrl' className="input" placeholder="Photo URL" />
                                {/* password */}
                                <div className='relative'>
                                    <label className="label">Password</label>
                                    <input type={passToggle ? "text" : "password"} required name='password' className="input" placeholder="Password" />
                                    {/* toggle button */}
                                    <button onClick={handleToggle} className='absolute top-8 right-6'>{passToggle ? <IoEyeOutline size={15} /> : <LuEyeClosed />}</button>
                                </div>

                                <button className="btn btn-neutral mt-4">Register</button>
                            </fieldset>
                        </form>

                        {/* showing password waring on dom */}
                        {
                            error && <p className='text-red-500'>{error}</p>
                        }
                        <span className='text-center'>OR</span>

                        {/* google button */}
                        <button onClick={handleGoogleLogin} className='btn btn-outline btn-secondary w-full'><FcGoogle size={20} /> Login with Google</button>
                        <div className='flex'><p>Already have an account? <Link to='/auth/login' className="text-red-600 hover:cursor-pointer">Login</Link></p> </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;