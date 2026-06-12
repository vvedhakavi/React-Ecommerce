import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext();

 const CartProvider = ({children}) => {
 
const [cartItems, setCartItems] = useState(()=>{

    const storedCartItems = localStorage.getItem("cartItems");

    return storedCartItems ? JSON.parse(storedCartItems): [];
})

useEffect(()=>{
    localStorage.setItem("cartItems",JSON.stringify(cartItems));

},[cartItems])

  return (
    <div>
      <CartContext.Provider
      value={{
        cartItems,
        setCartItems
      }}
      >
        {children}
      </CartContext.Provider>
    </div>
  )
}

export default CartProvider
