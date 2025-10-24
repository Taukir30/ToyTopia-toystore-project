import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    //register function
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword( auth, email, password );
    }

    //update function
    const updateUser = (user, userProfile) => {

        return updateProfile(user, userProfile);
    }

    //log in function
    const logInUser = ( email, password ) => {
        setLoading(true);
        return signInWithEmailAndPassword( auth, email, password );
    }

    //log out function
    const logOut = () => {
        return signOut( auth );
    }

    //password reset email function
    const resetUserPassword = (email) => {
        return sendPasswordResetEmail( auth, email );
    }

    //user observer
    useEffect( ()=>{
        //mount
        const unsubscribe = onAuthStateChanged( auth, currentUser => {
            setUser(currentUser);
            setLoading(false);
        })
        //unmount
        return ()=>unsubscribe();
    },[])

    //value prop declaring
    const authInfo = {
        createUser,
        setUser,
        user,
        updateUser,
        logInUser,
        logOut,
        resetUserPassword,
        loading,
        setLoading,
    }

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;