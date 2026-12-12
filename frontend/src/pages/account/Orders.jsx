import React from 'react'
import Layout from '../../components/layouts/Layout'
import { Link } from 'react-router-dom'
import { IoIosArrowForward } from "react-icons/io";
import Sidebar from './Sidebar';

const Orders = () => {
  return (
    <Layout>
       {/* Breadcrumb */}
        <div className="max-w-360 lg:px-8 px-5 mx-auto py-5 ">
          <div className='flex gap-x-1 items-center text-sm'>
            <Link to={'/'}>Account</Link>
            <IoIosArrowForward />
            <Link className='font-bold'>Orders</Link>
          </div>
        </div>
          {/* Title */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 ">
          <div className='flex text-4xl text-green-400'>
            Orders
          </div>
        </div>

         {/* Main Part */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 pt-5 pb-10">
          <div className="grid grid-cols-12 gap-5">
            {/* Sidebar */}
              <Sidebar/>
            {/* Form Area */}
            <div className='lg:col-span-9 col-span-12 '>
              <div className='shadow-lg rounded-md mb-10'>
                <h2 className='bg-gray-100 px-5 py-3 rounded-t-md text-lg font-semibold'>Orders</h2>
                <div className='overflow-auto'>
                  <table className='w-full'>
                    <thead>
                      <tr className='text-left border-b border-gray-200 text-gray-600'>
                        <th className='px-3 py-2'>Customer</th>
                        <th className='px-3 py-2'>Email</th>
                        <th className='px-3 py-2'>Phone</th>
                        <th className='px-3 py-2'>Amount</th>
                        <th className='px-3 py-2'>State</th>
                        <th className='px-3 py-2'>Date</th>
                        <th className='px-3 py-2'>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className='text-left border-b border-gray-200 text-gray-600'>
                        <td className='py-2 px-3 font-bold'>Assad Dom</td>
                        <td className='py-2 px-3'>assaddom@gmail.com</td>
                        <td className='py-2 px-3'>0658758999</td>
                        <td className='py-2 px-3 font-bold'>$100</td>
                        <td className='py-2 px-3'>Pending</td>
                        <td className='py-2 px-3'>20/10/2026</td>
                        <td className='py-2 px-3'>Action</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
            </div>
          </div>
        </div>
    </Layout>
  )
}

export default Orders