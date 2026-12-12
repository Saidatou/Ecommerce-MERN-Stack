import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FaUser } from "react-icons/fa";
import { IoCart } from "react-icons/io5";
import { FaLock } from "react-icons/fa";
import { IoLogOutSharp } from "react-icons/io5";
import { AuthContext } from '../../context/Auth';

const Sidebar = () => {

    const {logout} = useContext(AuthContext)
  return (
    <div className='lg:col-span-3 col-span-12'>
        <div className='space-y-1'>
        <Link to={`/account/profile`} className="bg-green-300 px-4 py-2 w-full flex items-center text-md  rounded-md text-gray-900
        hover:bg-gray-900 hover:text-white font-semibold">
            <FaUser className='me-2'/> Profile
        </Link>
        <Link to={`/account/orders`} className="bg-green-300 px-4 py-2 w-full  items-center flex text-md  rounded-md text-gray-900
        hover:bg-gray-900 hover:text-white font-semibold">
            <IoCart className='me-2'/> Orders
        </Link>
        <Link  to={`/account/change-password`} className="bg-green-300 px-4 py-2 w-full flex  items-center text-md  rounded-md text-gray-900
        hover:bg-gray-900 hover:text-white font-semibold">
            <FaLock className='me-2'/> Change Password
        </Link>
        <Link 
            onClick={() => logout()} 
            className="bg-green-300 px-4 py-2 w-full flex  items-center text-md  rounded-md text-gray-900
            hover:bg-gray-900 hover:text-white font-semibold">
            <IoLogOutSharp size={20} className='me-2'/> Logout
        </Link>
        </div>
    </div>
  )
}

export default Sidebar