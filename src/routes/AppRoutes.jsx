import React from 'react'
import { BrowserRouter ,Routes,Route} from 'react-router-dom'
import MainLayouts from '../layouts/MainLayouts'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Cart from '../pages/Cart'
import ProductDetails from '../pages/ProductDetails'

const AppRoutes = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<MainLayouts/>}>
    <Route index element={<Home/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/cart' element={<Cart/>}/>
    <Route path="product/:id" element={<ProductDetails/>} />
    </Route>
   </Routes>
   </BrowserRouter>
  )
}

export default AppRoutes
