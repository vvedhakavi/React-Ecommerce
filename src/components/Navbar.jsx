import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

const Navbar = () => {
  const {cartItems} = useContext(CartContext);
  return (
    
      <nav className="bg-pink-500 text-white p-4">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold">Welcome to E-commerce Store</h1>
            <div className='flex gap-5'>
                <Link to="/">Home</Link>
                <Link to="/cart">Cart ({cartItems.length})</Link>
                <Link to="/login">Login</Link>
            </div>
        </div>
      </nav>
    
  )
}

export default Navbar
