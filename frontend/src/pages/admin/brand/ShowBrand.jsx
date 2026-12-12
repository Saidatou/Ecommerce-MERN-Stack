import React, { useEffect, useState } from 'react'
import AdminLayout from '../../../components/layouts/AdminLayout'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import axios from "../../../common/adminAxios"
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";

const ShowBrand = () => {
    const [brands, setBrands] = useState([])
  const getBrands = async () => {
    try {
      const {data, success, message} = await axios.get("/admin/brands/all")
      if(success){
        setBrands(data?.brands)
      }
    } catch (error) {
      if(error.status === 400){
        toast.error(error?.response?.data?.message)
      } else {
        console.log(error.message || "Something went wrong")
      }
    }
  }
  const deleteBrand = async (id) => {
   if(confirm("Are you sure you want to delete ?")){
     try {
      const {data, success, message} = await axios.delete(`/admin/brands/${id}`)
      if(success){
        toast.success(message)
        getBrands()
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
    getBrands();
  },[])

  return (
    <AdminLayout>
      <div className="flex justify-between py-5 items-center">
        <h2 className='text-gray-700 font-semibold text-xl'>Brands</h2>
        <Link to={`/admin/brands/create`} className='bg-gray-900 px-4 py-2 rounded text-white'>Create</Link>
      </div>
        <div className="w-full">
          <table className='border border-gray-300 w-full'>
            <thead>
              <tr className='bg-gray-200'>
                <th className='px-3 py-2 text-left'>Name</th>
                <th className='px-3 py-2 text-left'>Status</th>
                <th className='px-3 py-2 text-center' width='100'>Action</th>
              </tr>
            </thead>
            <tbody>
               {
                  brands.length === 0 &&
                  <tr>
                    <td colSpan={3} className='py-10 bg-white text-center text-gray-700 text-sm'>Brand not found</td>
                  </tr>
                }
              {
                brands && brands.map(brand => {
                  return(
                      <tr key={`${brand?._id}`} className='bg-white border-b border-gray-300'>
                        <td className='px-3 py-2 text-left'>{brand.name}</td>
                        <td className='px-3 py-2 text-left'>
                          {
                            brand.status == 'active' && <p className='text-green-500'>Active</p>
                          }
                          {
                            brand.status == 'block' && <p className='text-red-500'>Block</p>
                          }
                        </td>
                        <td>
                          <div className="flex justify-center space-x-1">
                            <Link 
                              to={`/admin/brands/edit/${brand._id}`}
                              className='text-gray-700'>
                                <BsPencilSquare />
                            </Link>
                            <Link 
                                onClick={() => deleteBrand(brand._id)}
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

export default ShowBrand