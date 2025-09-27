import React from 'react'
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import { useState } from 'react';


const Authpage = () => {

  const [login, setLogin] =useState(true);

  return (
    <div className='min-h-screen bg-gray-100 flex flex-col items-center justify-center'>
        <h1 className='text-2xl font-bold text-center mb-5'>URL Shortner</h1>
        {login ?  <LoginForm state={setLogin} /> : <RegisterForm  state={setLogin} />}
    </div>
    
  )
}

export default Authpage;