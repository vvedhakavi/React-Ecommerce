import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../services/productService';
import { CartContext } from '../context/CartContext';

const ProductDetails = () => {

  const {cartItems,setCartItems}= useContext(CartContext);

  const addTocart = () =>{

    //find() method is used to check if the product already exists in the cartItems array based on its id. If the product is found, it will be stored in the existingProduct variable; otherwise, existingProduct will be undefined.
      const existingProduct = cartItems.find(
        (item)=> item.id === product.id);
      console.log(existingProduct);
      if(existingProduct){
        alert("Product alredy in cart");
        return;
      }

    setCartItems([...cartItems,{...product,quantity: 1}]);

    console.log("Cart Items:",[...cartItems,product]);
    
    console.log({...product,quantity: 1});
    
  };

const {id} = useParams();

const [product,setProduct] = useState(null);

const fetchProductDetails = async () => {
  const data = await getProductById(id);
  console.log(data);
  
  setProduct(data);
};

useEffect(()=>{
  fetchProductDetails();
},[id]);

if(!product){
  return 
  <h1>Loading...</h1>
}

  return (
    <div className='p-10'>
      
      <h1 className='text-3xl font-bold'>Product Details : {id}</h1>
      <img src={product.image} alt={product.title}/>
      <h2>{product.title}</h2>
      <h2>₹ {product.price}</h2>
      <h2>{product.description.slice(0,150)}</h2>
<button 
className='bg-blue-500 text-white px-14 py-2 rounded' 
onClick={addTocart}>Add To Cart</button>

    </div>
  )
}

export default ProductDetails
