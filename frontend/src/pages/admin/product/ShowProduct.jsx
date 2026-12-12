import React, { useEffect, useState } from 'react'
import AdminLayout from '../../../components/layouts/AdminLayout'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import axios from "../../../common/adminAxios"
import { BsPencilSquare } from "react-icons/bs";
import { FaTrashAlt } from "react-icons/fa";

const ShowProduct = () => {
      const [products, setProducts] = useState([])
  const getProducts = async () => {
    try {
      const {data, success, message} = await axios.get("/admin/products/all")
      if(success){
        setProducts(data?.products)
      }
    } catch (error) {
      if(error.status === 400){
        toast.error(error?.response?.data?.message)
      } else {
        console.log(error.message || "Something went wrong")
      }
    }
  }
  const deleteProduct = async (id) => {
         const confirmDelete = confirm("Are you sure you want to delete image?")

      if(!confirmDelete){
        return;
      }

     try {
      const {data, success, message} = await axios.delete(`/admin/products/${id}`)
      
      if(success){
        toast.success(message)
        getProducts()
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
    getProducts();
  },[])


return (
    <AdminLayout>
      <div className="flex justify-between py-5 items-center">
        <h2 className='text-gray-700 font-semibold text-xl'>Products</h2>
        <Link to={`/admin/products/create`} className='bg-gray-900 px-4 py-2 rounded text-white'>Create</Link>
      </div>
        <div className="w-full">
          <table className='border border-gray-300 w-full'>
            <thead>
              <tr className='bg-gray-200'>
                <th className='px-3 py-2 text-left'>Product</th>
                <th className='px-3 py-2 text-left'>Name</th>
                <th className='px-3 py-2 text-left'>Category</th>
                <th className='px-3 py-2 text-left'>Price</th>
                <th className='px-3 py-2 text-left'>Qty</th>
                <th className='px-3 py-2 text-left'>Featured</th>
                <th className='px-3 py-2 text-left'>Status</th>
                <th className='px-3 py-2 text-center' width='100'>Action</th>
              </tr>
            </thead>
            <tbody>
               {
                  products.length === 0 &&
                  <tr>
                    <td colSpan={7} className='py-10 bg-white text-center text-gray-700 text-sm'>Product not found</td>
                  </tr>
                }
              {
                products && products.map(product => {
                  return(
                      <tr key={`${product?._id}`} className='bg-white border-b border-gray-300'>
                        <td className='px-3 py-2 text-left'>
                          <div className="flex items-center">
                            {
                              product.gallery.length > 0 && <img src={product?.gallery[0].url}  alt=''
                              className='w-10 h-10 rounded-md me-3' />
                            }
                            {
                              product.gallery.length === 0 && <img src={`https://placehold.co/600x600`}  alt=''
                              className='w-10 h-10 rounded-md me-3' />
                            }
                          </div>
                          </td>
                        <td className='px-3 py-2 text-left'>{product?.name}</td>
                        <td className='px-3 py-2 text-left'>{product?.category?.name}</td>
                        <td className='px-3 py-2 text-left'>{product.price}</td>
                        <td className='px-3 py-2 text-left'>{product.qty}</td>
                        <td className='px-3 py-2 text-left'>
                          {
                            product.isFeatured == 'yes' && <p className='text-green-500'>Yes</p>
                          }
                          {
                            product.isFeatured == 'no' && <p className='text-red-500'>No</p>
                          }
                        </td>
                        <td className='px-3 py-2 text-left'>
                          {
                            product.status == 'active' && <p className='text-green-500'>Active</p>
                          }
                          {
                            product.status == 'block' && <p className='text-red-700'>Block</p>
                          }
                        </td>
                        <td>
                          <div className="flex justify-center space-x-1">
                            <Link 
                              to={`/admin/products/edit/${product._id}`}
                              className='text-gray-700'>
                                <BsPencilSquare />
                            </Link>
                            <Link 
                                onClick={() => deleteProduct(product._id)}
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

export default ShowProduct