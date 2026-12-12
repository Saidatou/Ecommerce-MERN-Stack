import React, { useEffect, useState } from 'react'
import AdminLayout from '../../../components/layouts/AdminLayout'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from "../../../common/adminAxios"
import toast from 'react-hot-toast'

const EditSubCategory = () => {
   const {register, handleSubmit, formState: {errors}, reset} =useForm()
      const navigate = useNavigate()
      const [loading, setLoading] = useState(false)
      const [categories, setCategories] =useState([])
      const [subCategory, setSubCategory] = useState({})
      const {id} = useParams()
    
      const updateSubCategory = async (formData) => {
        setLoading(true)
        try {
          const {data, success, message} = await axios.put(`/admin/sub-categories/update/${id}`, formData)
          if(success){
            toast.success(message)
            navigate("/admin/sub-categories")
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
  
      const getCategories = async () => {
      try {
        const {data, success, message} = await axios.get(`/admin/categories/all`)
        if(success){
          setCategories(data?.categories)
        }
      } catch (error) {
        if(error.status === 400){
          toast.error(error?.response?.data?.message)
        } else {
          console.log(error.message || "Something went wrong")
        }
      } 
      }
      
      const getSubCategory = async () => {
    
      try {
        const {data, success, message} = await axios.get(`/admin/sub-categories/${id}`)
        if(success){
          reset({
            name: data?.subCategory?.name,
            category: data?.subCategory?.category,
            status: data?.subCategory?.status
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
        getCategories();
        getSubCategory();
      },[])
  
      return (
        <AdminLayout>
             <div className="flex justify-between py-5">
            <h2 className='text-gray-700 font-semibold text-xl'>Edit Sub-Category</h2>
            <Link to={`/admin/sub-categories`} className='bg-gray-900 px-4 py-2 rounded text-white'>Back</Link>
          </div>
    
             <div className="w-full">
              <div className="shadow bg-white px-4 py-4 rounded-md">
                <form onSubmit={handleSubmit(updateSubCategory)} className='space-y-4'>
                  <div className='flex flex-col'>
                    <label  className='text-sm text-gray-900 mb-2'>Category</label>
                   <select 
                    {
                        ...register("category",{
                          required: "Please select a category"
                        })
                      }
                   
                      className='border border-gray-200 px-3 py-2 rounded ' 
                   >
                    <option value="">Select a Category</option>
                    {
                      categories && categories.map(category => {
                        return(
                          <option key={category?._id} value={category?._id}>{category?.name}</option>
                        )
                      })
                    }
                      
                   </select>
                      {
                        errors?.category && <p className='text-red-500'>{errors?.category?.message}</p>
                      }
                  </div>
  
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
                          loading ?  "Please wait ..." : "Update"
                        }
                        
                      </button>
                </form>
              </div>
            </div>
        </AdminLayout>
      )
}

export default EditSubCategory