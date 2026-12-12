import React, { useEffect, useState } from 'react'
import AdminLayout from '../../../components/layouts/AdminLayout'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from "../../../common/adminAxios"
import toast from 'react-hot-toast'

const EditCategory = () => {
   const {register, handleSubmit, formState: {errors}, reset} =useForm()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const {id} = useParams()
    const [category, setCategory] = useState({})
  
    const saveCategory = async (formData) => {
      setLoading(true)
      try {
        const {data, success, message} = await axios.put(`/admin/categories/update/${id}`, formData)
        if(success){
          toast.success(message)
          navigate("/admin/categories")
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

    const getCategory = async () => {
    
      try {
        const {data, success, message} = await axios.get(`/admin/categories/${id}`)
        if(success){
          setCategory(data?.category)
          reset({
            name: data?.category?.name,
            status: data?.category?.status
          })
        }
      } catch (error) {
        if(error.status === 400){
          toast.error(error?.response?.data?.message)
        } else {
          console.log(error.message || "Something went wrong")
        }
      } 
      }
      
    useEffect(() => {
      getCategory()
    },[])

    return (
      <AdminLayout>
           <div className="flex justify-between py-5">
          <h2 className='text-gray-700 font-semibold text-xl'>Edit Category</h2>
          <Link to={`/admin/categories`} className='bg-gray-900 px-4 py-2 rounded text-white'>Back</Link>
        </div>
  
           <div className="w-full">
            <div className="shadow bg-white px-4 py-4 rounded-md">
              <form onSubmit={handleSubmit(saveCategory)} className='space-y-4'>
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
                    className='bg-gray-900 px-4 py-2 rounded text-white cursor-pointer'
                    >
                      {
                        loading ?  "Please wait ..." : "Update"
                      }
                      
                    </button>
              </form>
            </div>
          </div>
      </AdminLayout>
    )
}

export default EditCategory