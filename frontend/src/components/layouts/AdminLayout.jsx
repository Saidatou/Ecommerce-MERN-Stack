import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import { FaList } from "react-icons/fa";
import { AdminAuthContext } from '../../context/AdminAuth';

const AdminLayout = ({children}) => {
     const {logout} = useContext(AdminAuthContext)
  return (
    <div className='bg-gray-100 flex min-h-screen '>
      {/* Sidebar */}
      <div className='bg-white w-64 md:block hidden'>
        <div className='pt-4 px-5 pb-3'>
          <Link to={'/'}>
                <span className='text-3xl text-green-500 font-bold'>X</span>
                <span className='text-3xl text-slate-800 font-bold'>ECOMM</span>
            </Link>
        </div>

        <nav className='flex flex-col px-4 '>
          <Link  to={`/admin/dashboard`} className='text-lg flex items-center text-gray-700 font-medium hover:bg-gray-100 px-3 py-1.5 rounded-md'>
            <FaHome  className='me-2'/>Dashboard
          </Link>
          <Link to={`/admin/categories`} className='text-lg flex items-center text-gray-700 font-medium hover:bg-gray-100 px-3 py-1.5 rounded-md'>
            <FaList className='me-2' />Category
          </Link>
          <Link to={`/admin/sub-categories`} className='text-lg flex items-center text-gray-700 font-medium hover:bg-gray-100 px-3 py-1.5 rounded-md'>
             <FaList className='me-2' /> Sub Category</Link>
          <Link to={`/admin/brands`}  className='text-lg flex items-center text-gray-700 font-medium hover:bg-gray-100 px-3 py-1.5 rounded-md'>
             <FaList className='me-2' /> Brands</Link>
          <Link to={`/admin/products`}  className='text-lg flex items-center text-gray-700 font-medium hover:bg-gray-100 px-3 py-1.5 rounded-md'>
             <FaList className='me-2' /> Products</Link>
          
          <Link className='text-lg flex items-center text-gray-700 font-medium hover:bg-gray-100 px-3 py-1.5 rounded-md'>
             <FaList className='me-2' />Orders</Link>
        </nav>

      </div>

      {/* Right container */}

      <div className='flex-1 p-5 '>
          <div className='bg-white rounded-md px-4 py-3.5 w-full flex justify-between'>
            <div className='text-gray-700'>Welcome, <span className='text-gray-900 font-bold'>Saïdatou BABA-TOHEROU</span></div>
            <Link onClick={() => logout()} className='bg-red-400 rounded-md text-sm px-3 py-1 text-white'>Logout</Link>
          </div>
         {children}
      </div>

    </div>
  )
}

export default AdminLayout