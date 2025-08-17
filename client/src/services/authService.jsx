import React from 'react'
import store from '../redux/store'
import { authAction, authRegister } from '../redux/features/authAction';


export const handleLogin = (e, email, password, role) => {
    e.preventDefault();
    try {
        if (!role || !email || !password) {
            alert("Please Provide All Fields")
        }
        store.dispatch(authAction({ email, password, role }));
    }
    catch (error) {
        console.log(err);

    }
}

export const handleRegister = (e,
    name,
    role,
    email,
    password,
    phone,
    organisationName,
    address,
    hospitalName,
    website) => {
    e.preventDefault();
    try {
        store.dispatch(authRegister({
            name,
            role,
            email,
            password,
            phone,
            organisationName,
            address,
            hospitalName,
            website
        }))
    }
    catch (error) {
        console.log(error);
    }
}