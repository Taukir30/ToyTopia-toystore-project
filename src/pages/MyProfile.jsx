import React, { use } from 'react';
import { AuthContext } from '../provider/AuthContext';
import MyContainer from '../components/MyContainer';
import { toast } from 'react-toastify';

const MyProfile = () => {

    const { user, updateUser } = use(AuthContext);

    // console.log(user);

    const handleUpdate = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photoUrl = e.target.photo.value;
        // const userProfile = { displayName: name, photoURL: photoUrl };
        const userProfile = {};
        
        if(name) userProfile.displayName = name;
        if(photoUrl) userProfile.photoURL = photoUrl;

        // console.log(userProfile)

        updateUser(user, userProfile)
            .then( ()=>{
                toast('Profile Updated !');
                e.target.reset();
            })
            .catch();
    }

    return (
        <div>
            <MyContainer>
                <div className="hero bg-base-200 my-15 rounded border border-[#F3A26D] shadow-md">
                    <div className="hero-content w-full flex-col md:flex-row justify-start gap-10">
                        <div className='w-[250px] h-[250px] md:w-[300px] md:h-[300px] bg-cover bg-center rounded-full p-1' style={{ backgroundImage: `url(${user.photoURL})` }}>

                        </div>
                        <div className='w-full md:w-auto'>
                            <h1 className="text-3xl font-bold my-5 border-b-2 w-[250px] sm:w-full overflow-hidden">User Details</h1>
                            <p className='text-gray-600 font-semibold w-[250px] sm:w-full overflow-hidden'>
                                Name : <span className='text-[#632EE3]'>{user.displayName}</span>
                            </p>

                            <p className='text-gray-600 font-semibold w-[250px] sm:w-full overflow-hidden'>
                                Email : <span className='text-[#632EE3]'>{user.email}</span>
                            </p>

                            <p className='text-gray-600 font-semibold w-[250px] sm:w-full overflow-hidden'>
                                Photo URL : <span className='text-[#632EE3] w-full overflow-hidden'>{user.photoURL}</span>
                            </p>

                            <form onSubmit={handleUpdate} className='my-5 '>
                                <fieldset className="fieldset">
                                    <label className="label">Update Name:</label>
                                    <input type="text" name='name' className="input" placeholder="New Name" />

                                    <label className="label">Update Photo:</label>
                                    <input type="text" name='photo' className="input" placeholder="Phto URL" />
                                    <button className='btn btn-primary w-30'>Update</button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </MyContainer>
            {/* <h1>{user.displayName}</h1> */}
        </div>
    );
};

export default MyProfile;