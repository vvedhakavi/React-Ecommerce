
import './App.css'
import CartProvider from './context/CartContext'
import AppRoutes from './routes/AppRoutes'

function App() {
 

  return (
    <>
      {/* <div className="min-h-screen bg-black flex items-center justify-center">
      <h1 className="text-5xl text-white font-bold">
        Hello Tailwind
      </h1>
    </div> */}
    <CartProvider> 
      <AppRoutes/>
    </CartProvider>
   
    </>
  )
}

export default App
