import React, { useEffect, useState } from 'react'
import Layout from '../components/layouts/Layout'
import { Link, useParams } from 'react-router-dom'
import { IoIosArrowForward } from "react-icons/io";

import axios from "../common/userAxios"


const Product = () => {
 
const [product, setProduct] = useState({})
const [gallery, setGallery] = useState([])
const {id} = useParams()

const [mainImage, setMainImage] = useState(null)

const handleGallery = (item) =>{
  setMainImage(item)
}

const getProduct = async () => {
  try {
    const {success, data, message} = await axios.get(`/home/get-product/${id}`)
    if(success){
      setProduct(data?.product)
      setGallery(data?.product?.gallery)
    }
  } catch (error) {
        console.log(error.message || "Something went wrong")
  }
}

useEffect(() => {
  getProduct()
},[])

useEffect(() => {
  if(gallery){
    setMainImage(gallery[0])
  }
},[product])
  return (
    <Layout>
       {/* Breadcrumb */}
        <div className="max-w-360 lg:px-8 px-5 mx-auto py-5 ">
          <div className='flex gap-x-1 items-center text-sm'>
            <Link to={'/'}>Home</Link>
            <IoIosArrowForward />
            
            <Link className='font-bold'>Product</Link>
          </div>
        </div>

       {/* Product */}
        <div className="max-w-360 lg:px-8 px-5 mx-auto py-5 ">
          <div className='grid grid-cols-12 gap-5'>
              <div className='col-span-12 lg:col-span-5   bg-slate-50'>
                {/* Gallerie */}
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-10">
                      {/* main Image */}
                      <img src={mainImage?.url} className='w-full rounded-md' alt="" />
                    </div>
                    <div className="col-span-2">
                      {/* small images */}
                      {
                        gallery && gallery.map(item => {
                          return(
                            <Link className=' flex mb-2 bg-gray-100 border border-gray-200 rounded-md' key={item.id} >
                              <img  onClick={() => handleGallery(item)} src={item.url} className='w-full rounded-md bg-slate-50' alt="" />
                            </Link>
                          )
                        })
                      }
                    </div>
                </div>
              </div>
              <div className='col-span-12 lg:col-span-7'>
                {/* Products info */}
                <h2 className="font-bold text-2xl text-gray-800">{product?.name}</h2>
                {/* price */}
                {
                  product.discountPrice > 0 && 

                  <div className='font-bold text-lg pt-3'>
                    ${product.discountPrice} {" "}
                    <span className='text-gray-500 font-normal line-through'>${product.price}</span>
                  </div>
                }
                
                {/* Description */}
                <div className='text-base text-gray-500 mt-3'>
                    {product?.description}
                </div>
                      {/* Sizes */}
                <div className="font-bold text-lg mt-3">Select size</div>
                <div className="flex gap-x-2 mt-3">
                  {
                    product.sizes && product.sizes.length > 0 &&

                    product.sizes.map((size, index) => {
                      return(
                        <div key={index} className='bg-gray-100 flex cursor-pointer hover:bg-gray-800 hover:text-white rounded-md w-10 h-10 items-center justify-center text-center'>{size}</div>

                      )
                    })
                  }
                 
                </div>

               <div className='mt-8 border-b border-gray-200 pb-5'>
                  <Link className='bg-green-400 px-5 py-2 text-md rounded-md text-gray-800'>
                    Add to Cart
                </Link>
               </div>

               <div className='flex flex-col text-gray-500 mt-5'>
                <p>100% cotton</p>
                <p>Money Back guarantee</p>
                <p>Cash on delivery is available on this product</p>

               </div>
              </div>
          </div>
        </div>
    </Layout>
  )
}

export default Product