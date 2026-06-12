import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const Cart = () => {

  const {cartItems, setCartItems} = useContext(CartContext);
  console.log(cartItems);

  const removeFromCart = (id)=>{
const updateCart = cartItems.filter(
  (item)=> item.id !== id
);
setCartItems(updateCart);

}
const totalPrice = cartItems.reduce(
  (total, item)=> total + item.price,0
);
  return (
    
        <div className="p-10">
      <h1 className="text-3xl font-bold">b 
        Cart Page
      </h1>
      {cartItems.length === 0 ? (
        <h3>Your cart is empty.</h3>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index} className="border p-4 mb-4">

             

              <img src={item.image} alt={item.title} className="w-20 h-20 object-cover mb-2" />

              <h2 className="text-xl font-semibold">{item.title}</h2>

              <h5>Price: ₹ {item.price}</h5>
                <button className="bg-red-500 text-white px-4 py-2 rounded" onClick={()=> removeFromCart(item.id)}>Remove</button>
                 
            </li>
            
          ))}
          <h2 className="text-2xl font-bold mt-4">Total: ₹ {totalPrice.toFixed(2)} </h2>
        </ul>
      
      )}
      
    </div>
    
  )
}

export default Cart
