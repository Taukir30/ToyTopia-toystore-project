import React, { use } from 'react';
import { Title } from 'react-head';
import { useOutletContext } from 'react-router';
import { AuthContext } from '../provider/AuthContext';
import { toast } from 'react-toastify';

const ForgotPass = () => {

    const {resetUserPassword} = use(AuthContext);

    const {email} = useOutletContext();

    const handleReset = (e) => {
        e.preventDefault();
        
        resetUserPassword( email )
            .then( ()=>{
                toast('Password Reset Email Sent!');
                window.open("http://mail.google.com", "_blank");
            })
    }

    return (
        <div>
            <div className="hero py-5">
                <Title>{`ToyTopia | Reset Password`}</Title>
                <div className="hero-content flex-col min-w-[360px]">
                    <div className="text-center lg:text-left">
                        <h1 className="text-4xl font-bold">Reset Password</h1>
                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl my-5">
                        <div className="card-body">
                            <form onSubmit={handleReset}>
                                <fieldset className="fieldset">
                                    {/* email */}
                                    <label className="label">Email</label>
                                    <input type="email" defaultValue={email} name='email' required className="input" placeholder="Email" />
                                    
                                    <button className="btn btn-neutral mt-4">Reset Password</button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPass;