import React from 'react'

const Login = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="shadow-lg p-10 rounded-lg w-96">
        <h1 className="text-3xl font-bold mb-5">Login</h1>
        <input type='email' placeholder='Email'  className='border p-2 w-full mb-4'></input> 
        <input type='password' placeholder='Password' className='border p-2 w-full mb-4'></input>
        <button className='bg-pink-500 text-white px-4 py-2 w-full'>Login</button>
      </div>
    </div>
  )
}

export default Login
