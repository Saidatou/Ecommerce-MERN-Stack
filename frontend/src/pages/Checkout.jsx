import React from 'react'
import Layout from '../components/layouts/Layout'
import { Link } from 'react-router-dom'
import { IoIosArrowForward } from "react-icons/io";
import ProductImg from "../assets/product1.png"

const Checkout = () => {
  return (
    <Layout>
       {/* Breadcrumb */}
        <div className="max-w-360 lg:px-8 px-5 mx-auto py-5 ">
          <div className='flex gap-x-1 items-center text-sm'>
            <Link to={'/'}>Home</Link>
            <IoIosArrowForward />
            <Link className='font-bold'>Checkout</Link>
          </div>
        </div>
         {/* Title */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 py-5">
          <div className='flex text-4xl text-green-400'>
            Checkout
          </div>
        </div>

         {/* Main Container */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 py-5">
          <div className='grid grid-cols-12 gap-5'>
            {/* Billing Form */}
            <div className='lg:col-span-8 col-span-12'>
              <div className='shadow-lg rounded-md px-6 py-5 border border-gray-100'>
                <h2 className='text-2xl text-gray-800 font-semibold pb-3 border-b border-gray-200 mt-2'>Billing Details</h2>
              <form className='space-y-3'>
                <div>
                  <input 
                  placeholder='Name'
                  type="text" 
                  className='border border-gray-200 w-full px-3 py-3 rounded-md'/>
                </div>

                <div className='grid grid-cols-2 gap-3'>
                  <div>
                    <input 
                      placeholder='Email'
                      type="text" 
                      className='border border-gray-200 w-full px-3 py-3 rounded-md'/>
                  </div>
                  <div>
                    <input 
                      placeholder='Phone number'
                      type="text" 
                      className='border border-gray-200 w-full px-3 py-3 rounded-md'/>
                  </div>
                </div>

                <div>
                  <textarea 
                  placeholder='Address'
                  className='border border-gray-200 w-full px-3 py-3 rounded-md'
                  rows={3}></textarea>
                </div>

                <div className='grid grid-cols-2 gap-3'>
                  <div>
                    <input 
                      placeholder='City'
                      type="text" 
                      className='border border-gray-200 w-full px-3 py-3 rounded-md'/>
                  </div>
                  <div>
                    <input 
                      placeholder='State'
                      type="text" 
                      className='border border-gray-200 w-full px-3 py-3 rounded-md'/>
                  </div>
                </div>

                 <div>
                    <input 
                      placeholder='ZipCode'
                      type="text" 
                      className='border border-gray-200 w-full px-3 py-3 rounded-md'/>
                  </div>

              </form>
              </div>
            </div>
            {/* Cart summary */}
            <div className='lg:col-span-4 col-span-12'>
              <div className='rounded-md bg-gray-50 p-5 shadow-md'>
                <h2 className='text-2xl text-gray-800 font-semibold pb-3 mb-3 border-b border-gray-200 mt-2'>Order Summary</h2>
                <div className="grid grid-cols-12 gap-5 mb-3">
                  {/* Image */}
                  <div className='col-span-2'>
                     <img src={ProductImg} className='w-full rounded-md bg-slate-50' alt="" />
                  </div>
                  {/* Title, size, qty */}
                  <div className='col-span-8'>
                    {/* title */}
                    <h3 className='font-semibold text-gray-700 text-sm'>Nice White Jacket for Women</h3>
                    <div className='flex space-x-5 text-sm'>
                      <div className='text-gray-600'>Size: <span className='text-gray-800'>L</span></div>
                      <div className='text-gray-600'>Qty: <span className='text-gray-800'>2</span></div>
                    </div>
                  </div>
                  {/* Price */}
                  <div className='col-span-2 text-sm font-semibold text-right'>$100</div>

                </div>

                <div className="grid grid-cols-12 gap-5 mb-3">
                  {/* Image */}
                  <div className='col-span-2'>
                     <img src={ProductImg} className='w-full rounded-md bg-slate-50' alt="" />
                  </div>
                  {/* Title, size, qty */}
                  <div className='col-span-8'>
                    {/* title */}
                    <h3 className='font-semibold text-gray-700 text-sm'>Nice White Jacket for Women</h3>
                    <div className='flex space-x-5 text-sm'>
                      <div className='text-gray-600'>Size: <span className='text-gray-800'>L</span></div>
                      <div className='text-gray-600'>Qty: <span className='text-gray-800'>2</span></div>
                    </div>
                  </div>
                  {/* Price */}
                  <div className='col-span-2 text-sm font-semibold text-right'>$100</div>

                </div>

                <div className="flex justify-between text-sm text-gray-500 font-semibold py-3">
                  <div>Subtotal</div>
                  <div>$200</div>
                </div>

                <div className="flex justify-between border-b border-gray-200 pb-3 text-sm text-gray-900 font-semibold">
                  <div>Total</div>
                  <div>$300</div>
                </div>
                <div className='text-lg text-gray-900 font-bold mt-5'>
                  Payment Method
                </div>
                <div className="flex mb-5 items-center text-sm text-gray-800 space-x-5 mt-3">
                  <div className='flex items-center space-x-2'>
                    <input type="radio" checked />
                    <span>COD</span>
                  </div>
                  <div className=' flex items-center space-x-2'>
                    <input type="radio" />
                    <span>Stripe</span>
                  </div>
                </div>
                <button className='bg-green-400 px-5 font-semibold text-center py-2.5 w-full hover:bg-slate-900
                hover:text-white rounded-md'>
                Place Order securely</button>

                <div className='text-gray-700 text-sm text-center py-5'>  Secure payment & entcrypted checkout</div>
              </div>
            </div>
          </div>
        </div>
    </Layout>
  )
}

export default Checkout