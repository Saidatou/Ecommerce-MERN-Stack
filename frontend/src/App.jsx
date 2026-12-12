import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Login from './pages/Login'
import Register from './pages/Register'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Profile from './pages/account/Profile'
import Orders from './pages/account/Orders'
import ChangePassword from './pages/account/ChangePassword'
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import { Toaster } from 'react-hot-toast';
import RequireAdminAuth from './common/RequireAdminAuth'
import AdminGuest from './common/AdminGuest'
import CreateCategory from './pages/admin/category/CreateCategory'
import ShowCategory from './pages/admin/category/ShowCategory';
import EditCategory from './pages/admin/category/EditCategory'
import CreateSubCategory from './pages/admin/sub-category/CreateSubCategory';
import ShowSubCategory from './pages/admin/sub-category/showSubCategory'
import EditSubCategory from './pages/admin/sub-category/EditSubCategory'
import ShowBrand from './pages/admin/brand/ShowBrand'
import CreateBrand from './pages/admin/brand/CreateBrand'
import EditBrand from './pages/admin/brand/EditBrand'
import ShowProduct from './pages/admin/product/ShowProduct'
import CreateProduct from './pages/admin/product/CreateProduct'
import EditProduct from './pages/admin/product/EditProduct'
import RequireAuth from './common/RequireAuth'
import GuestAuth from './common/GuestAuth'


function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} /> 

        <Route path='/shop/:id' element={<Shop/>} /> 

        <Route path='/product/:id' element={<Product/>} />

        

        <Route path='/cart' element={<Cart/>} /> 
        <Route path='/checkout' element={<Checkout/>} /> 

        {/* Gest Routes */}

        <Route path='/register' 
            element={
              <GuestAuth>
                <Register/>
              </GuestAuth>
            } /> 
        <Route path='/login' 
            element={
              <GuestAuth>
                <Login/>
              </GuestAuth>
            } /> 

        {/* Protected Routes */}

        <Route path='/account/profile' 
          element={
            <RequireAuth>
              <Profile/>
            </RequireAuth>
        } /> 

        <Route path='/account/orders' 
          element={
            <RequireAuth>
              <Orders/>
            </RequireAuth>
        } 
          /> 
        <Route path='/account/change-password' 
          element={
            <RequireAuth>
              <ChangePassword/>
            </RequireAuth>
            } /> 


        {/* Admin Routes */}

        <Route 
          path='/admin/login' 
          element={
            <AdminGuest>
              <AdminLogin/>
            </AdminGuest>
          } /> 

        <Route 
          path='/admin/dashboard' 
          element={
            <RequireAdminAuth>
              <Dashboard/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/categories' 
          element={
            <RequireAdminAuth>
              <ShowCategory/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/categories/create' 
          element={
            <RequireAdminAuth>
              <CreateCategory/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/categories/edit/:id' 
          element={
            <RequireAdminAuth>
              <EditCategory/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/sub-categories' 
          element={
            <RequireAdminAuth>
              <ShowSubCategory/>
            </RequireAdminAuth>
          } /> 
        
        <Route 
          path='/admin/sub-categories/create' 
          element={
            <RequireAdminAuth>
              <CreateSubCategory/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/sub-categories/edit/:id' 
          element={
            <RequireAdminAuth>
              <EditSubCategory/>
            </RequireAdminAuth>
          } /> 
        <Route 
          path='/admin/brands' 
          element={
            <RequireAdminAuth>
              <ShowBrand/>
            </RequireAdminAuth>
          } /> 
        <Route 
          path='/admin/brands/create' 
          element={
            <RequireAdminAuth>
              <CreateBrand/>
            </RequireAdminAuth>
          } /> 
        <Route 
          path='/admin/brands/edit/:id' 
          element={
            <RequireAdminAuth>
              <EditBrand/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/products' 
          element={
            <RequireAdminAuth>
              <ShowProduct/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/products/create' 
          element={
            <RequireAdminAuth>
              <CreateProduct/>
            </RequireAdminAuth>
          } /> 

        <Route 
          path='/admin/products/edit/:id' 
          element={
            <RequireAdminAuth>
              <EditProduct/>
            </RequireAdminAuth>
          } /> 
        
      </Routes>

      
      
      <Toaster />
    </>
  )
}

export default App
