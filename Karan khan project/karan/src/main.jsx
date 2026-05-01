import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './Context/CartContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { WishlistProvider } from './Context/WishListContext.jsx'
import { CompareProvider } from './Context/CompareContext.jsx'
import { AuthProvider } from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
           <CompareProvider>
            <App/>
           </CompareProvider>
        </WishlistProvider>
      </CartProvider>
     </AuthProvider> 
    </BrowserRouter>
  </StrictMode>
)