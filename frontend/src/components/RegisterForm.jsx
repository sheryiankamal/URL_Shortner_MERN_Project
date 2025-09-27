import React, { useState } from 'react';
import { registerUser } from '../api/User.api';
import { useNavigate } from '@tanstack/react-router';
import { useDispatch } from 'react-redux';
import { login } from '../store/slice/authSlice';

const RegisterForm = ({state}) => {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const dispatch = useDispatch();
	const navigate =useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError('');
		try {
			const data =await registerUser(name, email, password);
			setLoading(false);
			dispatch(login(data.user));
			navigate({to: '/dashboard'});
			// Optionally redirect or show success
		} catch (err) {
			setLoading(false);
			setError(err?.message || 'Registration failed. Please try again.');
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="max-w-md mx-auto mt-10 p-6 border border-gray-200 rounded-lg bg-gray-50 shadow-md"
		>
			<h2 className="text-center text-2xl font-bold mb-6 text-gray-800">Register</h2>
			{error && (
				<div className="mb-4 text-red-600 text-center font-medium">{error}</div>
			)}
			<div className="mb-4">
				<label className="block mb-2 text-sm font-medium text-gray-700">
					Name
					<input
						type="text"
						value={name}
						onChange={e => setName(e.target.value)}
						required
                        
						className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
					/>
				</label>
			</div>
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
					{loading ? 'Registering...' : 'Register'}
				</button>
			</div>
			<div className="mt-4 text-center">
				<p className='cursor-pointer text-sm text-gray-600'>
					Already have an accout? <span onClick={()=>state(true)} className="text-blue-600 hover:underline font-medium"> Login</span>
				</p>
			</div>
		</form>
	);
};

export default RegisterForm;
