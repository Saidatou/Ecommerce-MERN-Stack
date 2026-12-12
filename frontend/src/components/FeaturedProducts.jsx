import React, { useEffect, useState } from 'react'
import axios from '../common/userAxios'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

const FeaturedProducts = () => {
    const [products, setProducts] = useState([])
    
    const getFeaturedProducts = async () => {
        try {
            const {message, data, success} = await axios.get('/home/featured-products')
            if(success){
                setProducts(data?.products)
            }
        } catch (error) {
        console.log(error.message || "Something went wrong")
        }
        }
    
    useEffect(() => {
        getFeaturedProducts();
    },[])

  return (
    <div className='max-w-360 mx-auto lg:px-8 px-5 py-10'>
        <h2 className='text-green-400 text-4xl font-medium pb-10'>Featured {" "}
            <span className='text-gray-700'>Products</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {
                products && products.map(product => {
                    return(
                        <Link to={`/product/${product._id}`} key={product._id}>
                            
                            <div className="bg-slate-100 overflow-hidden rounded-lg mb-3">
                                 {
                                    product.gallery.length > 0 && <img src={product?.gallery[0].url}  alt=''
                                    className='w-full object-cover h-100 duration-500 ease-out transition-transform hover:scale-110' />
                                }
                                {
                                    product.gallery.length === 0 && <img src={`https://placehold.co/600x600`}  alt=''
                                    className='w-full object-cover h-100 duration-500 ease-out transition-transform hover:scale-110' />
                                }
                               
                            </div>

                            <h3 className='text-lg text-gray-400 font-semibold'>{product.name}</h3>
                            <p className='text-base text-gray-700 font-semibold'>
                                ${product.discountPrice} {" "}
                                
                                <span className='line-through text-gray-500'>${product.price}</span>
                            </p>
                        </Link>
                    )
                })
            }
        </div>
    </div>
  )
}

export default FeaturedProducts