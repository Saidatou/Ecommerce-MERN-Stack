import React, { useState } from 'react'
import Layout from '../components/layouts/Layout'
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from "../common/userAxios"
import toast from 'react-hot-toast';

const Register = () => {
  const {register, handleSubmit, formState: {errors}, watch} = useForm()
  const password = watch('password')
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const RegisterUser = async(formData) => {
    setLoading(true)
    try {
      const {success, data, message}  = await axios.post('/auth/register', formData)
      if(success){
        toast.success(message)
        navigate('/login')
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
     <Layout>
      <div className='bg-gray-200 lg:px-8 px-5 w-full flex justify-center items-center py-30 mb-20'>
        {/* Login Form */}
        <div className='max-w-md shadow-md rounded-md px-8 py-7 bg-white w-full'>
          <h1 className='text-2xl text-gray-800 font-bold text-center'>Register</h1>
          <form className="space-y-4" onSubmit={handleSubmit(RegisterUser)}>
            <div className="flex flex-col space-y-2">
                <label className='text-sm text-gray-800'>Name</label>
                 <input 
                    {
                        ...register("name",{
                            required : "The name field is required"
                        })
                    }
                  type="text"
                  placeholder='Enter Your Name'
                  className='px-3 py-2 border border-gray-200 shadow rounded-md'
                 />
                  {
                    errors?.name && <p className='text-red-500'>{errors?.name?.message}</p>
                 }
            </div>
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
            <div className="flex flex-col space-y-2">
                <label className='text-sm text-gray-800'>Confirm Password</label>
                <input 
                    {
                        ...register("confirm_password",{
                            required : "The confirm password field is required",
                            validate: (value) => value === password || 
                            "Then confirm password must match with password"
                        })
                    }
                  type="password"
                  placeholder='Enter Confirm password'
                  className='px-3 py-2 border border-gray-200 shadow rounded-md'
                 />
                  {
                    errors?.confirm_password && <p className='text-red-500'>{errors?.confirm_password?.message}</p>
                 }
            </div>
            
            
            <div className="flex flex-col space-y-2 pt-3">
              <button  
              disabled={loading}
              className="bg-green-400 px-5 py-2 w-full text-md text-center rounded-md text-gray-800
              hover:bg-gray-900 hover:text-white">
                  {
                      !loading ? "Register" : "Please wait ... "
                    }
              </button>

            </div>
            <div className='text-center text-sm text-gray-800'>
                Already have an account? <Link to={`/login`}   className='hover:underline'>Login</Link>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  )
}

export default Register