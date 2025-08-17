import React from 'react'
import { createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';
import API from '../../services/API';

// LOGIN
export const authAction = createAsyncThunk(
    'auth/login',
    async ({ role, email, password }, { rejectWithValue }) => {
        try {
            const { data } = await API.post('/login', { role, email, password });
            if (data.success) {
                localStorage.setItem('token', data.token);
                return data;
            } else {
                return rejectWithValue(data.message || 'Login failed');
            }
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            }
            return rejectWithValue(error.message);
        }
    }
);

// REGISTER
export const authRegister = createAsyncThunk(
    'auth/register',
    async ({ name, role, email, password, phone, organization, address, hospitalName, website }, { rejectWithValue }) => {
        try {
            const { data } = await API.post('/register', {
                name,
                role,
                email,
                password,
                phone,
                organization, // ✅ match backend schema
                address,
                hospitalName,
                website
            });

            if (data.success) {
                return data; // return to handle navigation in component
            } else {
                return rejectWithValue(data.message || 'Registration failed');
            }
        } catch (error) {
            console.log(error);
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            }
            return rejectWithValue(error.message);
        }
    }
);

// CURRENT USER
export const getCurrentUser = createAsyncThunk(
    'auth/getCurrentUser',
    async (_, { rejectWithValue }) => {
        try {
            const res = await API.get('/current-user');
            if (res?.data) return res.data;
        } catch (error) {
            if (error.response && error.response.data.message) {
                return rejectWithValue(error.response.data.message);
            }
            return rejectWithValue(error.message);
        }
    }
);
