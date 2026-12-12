import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import axios from "../../common/adminAxios"
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AdminAuthContext } from '../../context/AdminAuth'

const AdminLogin = () => {

    const {register, handleSubmit, formState:{errors}} =useForm()
    const navigate = useNavigate()
    const {login} = useContext(AdminAuthContext)
    const [loading, setLoading] = useState(false)

    const onSubmit = async (formData) => {
        setLoading(true)
        try {
           const {message, success, data} = await axios.post("/admin/auth/login",formData) 
           if(success){
            const adminInfo = {
                token: data?.token
            }
            localStorage.setItem("xecomm-admin-info", JSON.stringify(adminInfo))
            login(adminInfo)
            navigate("/admin/dashboard")
            
           }
        } catch (error) {
            if(error.status === 400){
                toast.error(error?.response?.data?.message)
            } else {
                console.log(error.message || "Something went wrong")
            }
        } finally {
             setLoading(false)
        }
    }

    
  return (
    <>
        <div className='bg-gray-200 min-h-screen lg:px-8 px-5 w-full flex justify-center items-center py-30 mb-20'>
        {/* Login Form */}
        <div className='max-w-md shadow-md rounded-md px-8 py-7 bg-white w-full'>
          <h1 className='text-2xl text-gray-800 font-bold text-left mb-3'>Admin Login</h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col space-y-2">
                <label className='text-sm text-gray-800'>Email</label>
                <input 
                    {
                        ...register('email',{
                            required: "The email field is required",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address"
                            } 
                        })
                    }
                  type="text"
                  placeholder='Enter Email'
                  className='px-3 py-2 border border-gray-200 shadow rounded-md'
                 />
                 {
                    errors?.email && <p className='text-red-500'>{errors?.email?.message}</p>
                 }
            </div>
            <div className="flex flex-col space-y-2">
                <label className='text-sm text-gray-800'>Password</label>
                <input 
                     {
                        ...register("password",{
                            required : "The password field is required"
                        })
                    }
                  type="password"
                  placeholder='Enter Your Password'
                  className='px-3 py-2 border border-gray-200 shadow rounded-md'
                 />
                  {
                    errors?.password && <p className='text-red-500'>{errors?.password?.message}</p>
                 }
            </div>
           
            <div className="flex flex-col space-y-2 pt-3">
              <button 
              disabled={loading}
              className="bg-gray-900 px-5 py-2 w-full text-md text-center rounded-md text-white
              hover:bg-gray-700">
                  {
                    loading ? "Please wait ...": "Login"
                  }
              </button>
            </div>
            
          </form>
        </div>
      </div>
    </>
  )
}

export default AdminLogin