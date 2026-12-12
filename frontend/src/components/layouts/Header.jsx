import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IoCartOutline } from "react-icons/io5";
import axios from '../../common/userAxios'
import { AuthContext } from '../../context/Auth';

const Header = () => {
    const [categories, setCategories] = useState([])
    const {isUserLoggedIn} = useContext(AuthContext)
        
        const getCategories = async () => {
            try {
                const {message, data, success} = await axios.get('/home/get-categories')
                if(success){
                    setCategories(data?.categories)
                }
            } catch (error) {
            console.log(error.message || "Something went wrong")
            }
            }
        
        useEffect(() => {
            getCategories();
        },[])

  return (
   <header className='shadow'>
        <div className="bg-green-200">
            <div className='text-sm max-w-360 py-3 lg:px-8 px-5 mx-auto'>
                Free Delivery on Your First Order
            </div>
        </div>
        <div className='max-w-360 mx-auto lg:py-6 py-3 lg:px-8 px-5  flex justify-between items-center'>
            <Link to={'/'}>
                <span className='text-3xl text-green-500 font-bold'>X</span>
                <span className='text-3xl text-slate-800 font-bold'>ECOMM</span>
            </Link>

            <nav className='text-lg hidden text-gray-800 space-x-5 sm:flex items-center'>
                <Link className='hover:text-green-500' to={'/'}>Home</Link>
                {
                    categories && categories.map((category) => {
                        return(
                            <Link key={category?._id} className='hover:text-green-500'  
                            to={`/shop/${category?._id}`}>{category?.name}</Link>
                        )
                    })
                }
                
                
                <Link className='hover:text-green-500'  to={'/admin/login'}>Admin Login</Link>
                <Link className='hover:text-green-500'  to={'/admin/dashboard'}>Dashboard</Link>
            <Link className='relative' to={`/cart`}>
                <span className='bg-red-400 text-sm rounded-[50%] flex justify-center items-center
                text-white absolute left-2 w-6 h-6 -top-5.5 '>0</span>
                <IoCartOutline className='mt-1'/>
            </Link>
            {
                !isUserLoggedIn() && 
                <Link to={`/login`} className='bg-green-400 px-5 py-2 ms-3 text-md rounded-md text-gray-800
                    hover:bg-gray-900 hover:text-white'>
                        Login
                </Link>
            }
            {
                isUserLoggedIn() && 
                <Link to={`/account/profile`} className='bg-green-400 px-5 py-2 ms-3 text-md rounded-md text-gray-800
                    hover:bg-gray-900 hover:text-white'>
                        Profile
                </Link>
            }
            
            </nav>


        </div>
   </header>
  )
}

export default Header