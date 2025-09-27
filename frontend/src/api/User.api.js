import axios from 'axios';

export const loginUser = async (email, password) => {
    const { data } = await axios.post('/api/auth/login', { email, password }, { withCredentials: true });
    return data;
};

export const logoutUser = async () => {
    const { data } = await axios.get('/api/auth/logout', { withCredentials: true });
    return data;
};

export const registerUser = async (name, email, password) => {
    const { data } = await axios.post('/api/auth/register', { name, email, password }, { withCredentials: true });
    return data;
};

export const getCurrUser = async () => {
    const { data } = await axios.get('http://localhost:3000/api/auth/me', {
        withCredentials: true
    });
    return data;
};

export const getAllUserUrls = async () => {
    const { data } = await axios.get('/api/user/urls');
    return data;
};