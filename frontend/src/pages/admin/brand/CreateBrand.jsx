import React, { useState } from 'react'
import AdminLayout from '../../../components/layouts/AdminLayout'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from "../../../common/adminAxios"
import toast from 'react-hot-toast'

const CreateBrand = () => {
   const {register, handleSubmit, formState: {errors}} =useForm()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
  
    const saveBrand = async (formData) => {
      setLoading(true)
      try {
        const {data, success, message} = await axios.post("/admin/brands/create", formData)
        if(success){
          toast.success(message)
          navigate("/admin/brands")
        }
      } catch (error) {
        if(error.status === 400){
          toast.error(error?.response?.data?.message)
        } else {
          console.log(error.message || "Something went wrong")
        }
      } finally{
        setLoading(false)
      }
    }
    return (
      <AdminLayout>
           <div className="flex justify-between py-5 items-center">
          <h2 className='text-gray-700 font-semibold text-xl'>Create Brand</h2>
          <Link to={`/admin/brands`} className='bg-gray-900 px-4 py-2 rounded text-white'>Back</Link>
        </div>
  
           <div className="w-full">
            <div className="shadow bg-white px-4 py-4 rounded-md">
              <form onSubmit={handleSubmit(saveBrand)} className='space-y-4'>
                <div className='flex flex-col'>
                  <label className='text-sm text-gray-900 mb-2'>Name</label>
                  <input 
                    {
                      ...register("name",{
                        required: "The name field is required"
                      })
                    }
                    type="text" 
                    className='border border-gray-200 px-3 py-2 rounded ' 
                    placeholder='Name' />
                    {
                      errors?.name && <p className='text-red-500'>{errors?.name?.message}</p>
                    }
                </div>
  
                <div className='flex flex-col'>
                  <label  className='text-sm text-gray-900 mb-2'>Status</label>
                 <select 
                  {
                      ...register("status",{
                        required: "The status field is required"
                      })
                    }
                 
                    className='border border-gray-200 px-3 py-2 rounded ' 
                 >
                    <option value="active">Active</option>
                    <option value="block">Block</option>
                 </select>
                    {
                      errors?.status && <p className='text-red-500'>{errors?.status?.message}</p>
                    }
                </div>
                  <button
                    disabled = {loading}
                    className='bg-gray-900 px-4 py-2 rounded text-white  cursor-pointer'
                    >
                      {
                        loading ?  "Please wait ..." : "Create"
                      }
                      
                    </button>
              </form>
            </div>
          </div>
      </AdminLayout>
    )
}

export default CreateBrand