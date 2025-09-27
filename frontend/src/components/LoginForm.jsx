import React, { useState } from 'react';
import { loginUser } from '../api/User.api';
import {useDispatch, useSelector } from 'react-redux'
import { login } from '../store/slice/authSlice.js'
import { useNavigate } from '@tanstack/react-router';

const LoginForm = ({state}) => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const auth = useSelector((state)=> state.auth);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			const data =await loginUser(email, password);
			if(data.user){
				dispatch(login(data.user));
				navigate({ to: '/dashboard' });
			}
			console.log(data)
			setLoading(false);
		} catch (err) {
			setLoading(false);
			setError(err?.message || 'Login failed. Please try again.');
			console.log(err)
		}

	};

	return (
		<form
			onSubmit={handleSubmit}
			className="max-w-md mx-auto mt-10 p-4 border border-gray-200 rounded-lg bg-gray-50 shadow-md"
		>
			<h2 className="text-center text-2xl font-bold mb-4 text-gray-800">Login</h2>
				<div className="mb-4 text-red-600 text-center font-medium">{error}</div>
			<div className="mb-4">
				<label className="block mb-2 text-sm font-medium text-gray-700">
					Email
					<input
						type="email"
						value={email}
						onChange={e => setEmail(e.target.value)}
						required
						className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
					/>
				</label>
			</div>
			<div className="mb-4">
				<label className="block mb-2 text-sm font-medium text-gray-700">
					Password
					<input
						type="password"
						value={password}
						onChange={e => setPassword(e.target.value)}
						required
						className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
					/>
				</label>
			</div>
			<div>
				<button
					type="submit"
					className={`w-full py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
					disabled={loading}
				>
					{loading ? 'Logging in...' : 'Login'}
				</button>
			</div>
			<div className="mt-4 text-center">
				<p className='cursor-pointer text-sm text-gray-600'>
					Don't have an acount? <span onClick={()=>state(false)} className="text-blue-600 hover:underline font-medium"> Register</span>
				</p>
			</div>
		</form>
	);
};

export default LoginForm;
