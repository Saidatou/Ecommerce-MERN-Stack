import React, { useEffect, useState } from 'react'
import AdminLayout from '../../../components/layouts/AdminLayout'
import toast from 'react-hot-toast'
import axios from "../../../common/adminAxios"
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';

const ShowSubCategory = () => {
    const [subCategories, setSubCategories] = useState([])

    const getSubCategories = async () => {
      try {
        const {data, success, message} = await axios.get("/admin/sub-categories/all")
        if(success){
          setSubCategories(data?.subCategories)
        }
      } catch (error) {
        if(error.status === 400){
          toast.error(error?.response?.data?.message)
        } else {
          console.log(error.message || "Something went wrong")
        }
      }
    }
    const deleteSubCategory = async (id) => {
     if(confirm("Are you sure you want to delete ?")){
       try {
        const {data, success, message} = await axios.delete(`/admin/sub-categories/${id}`)
        if(success){
          toast.success(message)
          getSubCategories()
        }
      } catch (error) {
        if(error.status === 400){
          toast.error(error?.response?.data?.message)
        } else {
          console.log(error.message || "Something went wrong")
        }
      }
     }
    }
  
    useEffect(() => {
      getSubCategories();
    },[])
  
    return (
      <AdminLayout>
        <div className="flex justify-between py-5 items-center">
          <h2 className='text-gray-700 font-semibold text-xl'>Sub Categories</h2>
          <Link to={`/admin/sub-categories/create`} className='bg-gray-900 px-4 py-2 rounded text-white'>Create</Link>
        </div>
          <div className="w-full">
            <table className='border border-gray-300 w-full'>
              <thead>
                <tr className='bg-gray-200'>
                  <th className='px-3 py-2 text-left'>Name</th>
                  <th className='px-3 py-2 text-left'>Category</th>
                  <th className='px-3 py-2 text-left'>Status</th>
                  <th className='px-3 py-2 text-center' width='100'>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  subCategories.length === 0 &&
                  <tr>
                    <td colSpan={4} className='py-10 bg-white text-center text-gray-700 text-sm'>Sub Category not found</td>
                  </tr>
                }
                {
                  subCategories && subCategories.map(subCategory => {
                    return(
                        <tr key={`${subCategory?._id}`} className='bg-white border-b border-gray-300'>
                          <td className='px-3 py-2 text-left'>{subCategory?.name}</td>
                          <td className='px-3 py-2 text-left'>{subCategory?.category?.name}</td>
                          <td className='px-3 py-2 text-left'>
                            {
                              subCategory.status == 'active' && <p className='text-green-500'>Active</p>
                            }
                            {
                              subCategory.status == 'block' && <p className='text-red-500'>Block</p>
                            }
                          </td>
                          <td>
                            <div className="flex justify-center space-x-1">
                              <Link 
                                to={`/admin/sub-categories/edit/${subCategory._id}`}
                                className='text-gray-700'>
                                  <BsPencilSquare />
                              </Link>
                              <Link 
                                  onClick={() => deleteSubCategory(subCategory._id)}
                                  className='text-red-500'>
                                  <FaTrashAlt />
                              </Link>
                            </div>
                          </td>
                          
                        </tr>
                    )
                  })
                }
                
              </tbody>
            </table>
          </div>
      </AdminLayout>
    )
}

export default ShowSubCategory