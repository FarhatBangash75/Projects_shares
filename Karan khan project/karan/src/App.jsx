import React from 'react'
import MainLayout from './Layouts/MainLayout'
import Home from './Pages/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ChatFloating from './Components/common/ChatFloating'
import CartPage from './Pages/CartPage'
import ShopPage from './Pages/ShopPage'
import CheckoutPage from './Pages/CheckoutPage'
import AboutPage from './Pages/About'
import ContactContent from './Pages/ContactUs'
import BlogPage from './Pages/BlogPage'
import Dashboard from './Pages/Dashboard'
import Dashboard_Signup from './Pages/Dashboard_Signup'
import Dashboard_Login from './Pages/Dashboard_Login'
import { LoginPage } from './Pages/Login'
import { RegisterPage } from './Pages/Register'
import { ForgotPage } from './Pages/Forgot'
import WishlistPage from './Pages/WishList'
import ComparePage from './Pages/ComparePage'
import ProductDetails from './Pages/ProductDetails'
import Category from './Pages/Category'
import ProtectedRoute from './Route/ProtectedRoute'
import Dashboard_Blog from './Pages/Dashboard_Blog'
import Dashboard_Contact from './Pages/Dashboard_Contact'
import Dashboard_Shop from './Pages/Dashboard_Shop'
import Dashboard_Billing from './Pages/Dashboard_Billing'
import Home_product from './Pages/Home_product'
import { BillingProvider } from './Context/BillingContext'

function App() {
  return (
    <BillingProvider>
      <Routes>
        {/* ✅ Routes WITH Header (inside MainLayout) */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path='cart' element={<CartPage/>}/>
          <Route path='shop' element={<ShopPage/>}/>
          <Route path='about' element={<AboutPage/>}/>
          <Route path='contact' element={<ContactContent/>}/>
          <Route path='blog' element={<BlogPage/>}/>
          <Route path='login' element={<LoginPage/>}/>
          <Route path='register' element={<RegisterPage/>}/>
          <Route path='forgot' element={<ForgotPage/>}/>
          <Route path="wishlist" element={<WishlistPage/>}/>
          <Route path="compare" element={<ComparePage/>}/>
          <Route path='product/:slug' element={<ProductDetails/>}/>
          <Route path='category/:category' element={<Category/>}/>
          <Route path="/checkout" element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }/>
        </Route>

        {/* ✅ Routes WITHOUT Header (Dashboard routes - outside MainLayout) */}
        <Route path='Dashboard' element={<Dashboard/>}/>
        <Route path='Dashboard_Signup' element={<Dashboard_Signup/>}/>
        <Route path='Dashboard_Login' element={<Dashboard_Login/>}/>
        <Route path='Dashboard_Blog' element={<Dashboard_Blog/>}/>
        <Route path='Dashboard_Contact' element={<Dashboard_Contact/>}/>
        <Route path='Dashboard_Shop' element={<Dashboard_Shop/>}/>
        <Route path='Home_product' element={<Home_product/>}/>
        <Route path='Dashboard_Billing' element={<Dashboard_Billing/>}/>
      </Routes>
      {/* <ChatFloating /> */}
    </BillingProvider>
  )
}

export default App