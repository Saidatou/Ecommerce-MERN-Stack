import React, { useEffect, useState } from 'react'
import Layout from '../components/layouts/Layout';
import { Link, useParams } from 'react-router-dom';
import { IoIosArrowForward } from "react-icons/io";
import axios from '../common/userAxios'


const Shop = () => {

      const [products, setProducts] = useState([])
      const [subCategories, setSubCategories] = useState([])
      const [brands, setBrands] = useState([])
      const [price, setPrice] = useState([])
      const [subCategoryChecked, setSubCategoryChecked] = useState([])
      const [brandChecked, setBrandChecked] = useState([])
      const [loading, setLoading] = useState(false)
      const [category, setCategory] = useState([])

      const {id} = useParams()

           const getCategory = async () => {
            try {
                const {success, message, data} = await axios.get(`/home/get-category/${id}`)
                if(success){
                    setCategory(data?.category)
                }
            } catch (error) {
            console.log(error.message || "Something went wrong")
            }
          }
          
          const getProducts = async () => {
            setLoading(true)
            try {
              let search = []
              let searchParams = ""

              search.push(['category', id])

              if(subCategoryChecked.length > 0){
                search.push(['subCategory', subCategoryChecked])
              }

              if(brandChecked.length > 0){
                search.push(['brand', brandChecked])
              }

              if(price){
                search.push(['price', price])
              }

              if(search.length > 0){
                  searchParams = new URLSearchParams(search)
              }

            
              const {message, data, success} = await axios.get(`/home/get-products?${searchParams}`)

              if(success){
                  setProducts(data?.products)
              }
            } catch (error) {
              console.log(error.message || "Something went wrong")
            } finally{
              setLoading(false)
            }
          }

          const getSubCategories = async () => {
            try {
                const {success, message, data} = await axios.get('/home/get-sub-categories',{
                  params: {
                    category_id: id
                  }
                })
                if(success){
                    setSubCategories(data?.subCategories)
                }
            } catch (error) {
            console.log(error.message || "Something went wrong")
            }
          }

          const getBrands = async () => {
            try {
                const {message, data, success} = await axios.get('/home/get-brands')
                if(success){
                    setBrands(data?.brands)
                }
            } catch (error) {
            console.log(error.message || "Something went wrong")
            }
          }

          const handleSubCategory = (e) => {
            const {checked, value} = e.target
            if(checked){
              setSubCategoryChecked(pre => [...pre, value])
            }else{
              setSubCategoryChecked(subCategoryChecked.filter(id =>id != value))
            }
          }

          const handleBrand = (e) => {
            const {checked, value} = e.target
            if(checked){
              setBrandChecked(pre => [...pre, value])
            }else{
              setBrandChecked(brandChecked.filter(id =>id != value))
            }
          }

          const handlePrice = (e) => {
            setPrice(e.target.value)
          }

          const resetFilters = () => {
            setSubCategoryChecked([])
            setBrandChecked([])
            setPrice(null)
          }
          
          useEffect(() => {
            getCategory()
            getSubCategories()
            getBrands()
            setSubCategoryChecked([])
            setBrandChecked([])
            setPrice(null)
          },[id])

          useEffect(() => {
              getProducts();
          },[id, subCategoryChecked, brandChecked, price])

  return (
    <>
      <Layout>
        {/* Breadcrumb */}
        <div className="max-w-360 lg:px-8 px-5 mx-auto py-5 ">
          <div className='flex gap-x-1 items-center text-sm'>
            <Link to={'/'}>Home</Link>
            <IoIosArrowForward />
            <Link className='font-bold'>Shop</Link>
            <Link className='font-bold'>{category?.name}</Link>
          </div>
        </div>

        {/* Title */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 ">
          <div className='flex text-4xl text-green-400'>
            {category?.name}
          </div>
        </div>

        {/* Main container */}
        <div className="max-w-360 lg:px-8 mx-auto px-5 mt-5 ">
          <div className="grid grid-cols-12 gap-5">
              {/* Sidebar */}
            <div className="col-span-12 lg:col-span-2 pb-5">
              <div className="flex justify-between items-center mb-3  border-b border-gray-200 pb-3 ">
                <div className="text-2xl font-bold">Filters</div>
                <div className="font-semibold cursor-pointer" onClick={() => resetFilters()}>Clear</div>
              </div>
                {/* Categories Filter */}
              <div className='font-bold pt-2 mb-2'>Sub Categories</div>
              {
                subCategories && subCategories.map(subCategory => {
                  return(
                      <div key={subCategory?._id} className="flex items-center space-x-2 mb-1 ">
                        <input 
                          id={subCategory?._id} 
                          value={subCategory?._id} 
                          onChange={(e) => handleSubCategory(e)}
                          checked={subCategoryChecked.includes(subCategory?._id)}
                          type="checkbox" 
                          className='w-4 h-4 border border-gray-400' />
                        <span>{subCategory?.name}</span>
                      </div>
                  )
                })
              }
              
                {/* Brands Filter */}
              <div className='font-bold pt-4 mb-2'>Brands</div>
               {
                brands && brands.map(brand => {
                  return(
                      <div key={brand?._id} className="flex items-center space-x-2 mb-1 ">
                        <input 
                          id={brand?._id} 
                          value={brand?._id} 
                          onChange={(e) => handleBrand(e)}
                          checked={brandChecked.includes(brand?._id)}
                          type="checkbox" 
                          className='w-4 h-4 border border-gray-400' />
                        <span>{brand?.name}</span>
                      </div>
                  )
                })
              }

                {/* Price ranges Filter */}
              <div className='font-bold pt-2 mb-2'>Price range</div>
              <div className="flex items-center space-x-2 mb-1 ">
                <input 
                id='price-1'
                value={'under-50'}
                type="radio" 
                onChange={(e) => handlePrice(e)}
                checked={price == 'under-50' ? true : false}
                className='w-4 h-4 border border-gray-400' />
                <span>under 50 €</span>
              </div>
              <div className="flex items-center space-x-2 mb-1">
                <input 
                id='price-2'
                value={'50-100'}
                type="radio" 
                onChange={(e) => handlePrice(e)}
                checked={price == '50-100' ? true : false}
                className='w-4 h-4 border border-gray-400' />
                <span>50 € et 100 €</span>
              </div>
              <div className="flex items-center space-x-2 mb-1">
                <input 
                id='price-3'
                value={'above-100'}
                type="radio" 
                onChange={(e) => handlePrice(e)}
                checked={price == 'above-100' ? true : false}
                className='w-4 h-4 border border-gray-400' />
                <span> above 100 €</span>
              </div>
              
            </div>
            {/* Products */}
            <div className=" col-span-12 lg:col-span-10">

              {
                loading && 
                <div className='w-full flex justify-center items-center py-10 bg-gray-50'>
                    <div className='text-center'>
                      <h4 className='text-lg font-medium text-gray-800'>Please wait ....</h4>
                    
                    </div>
                </div>
              }

              {
                !loading && products.length === 0 &&
                <div className='w-full flex justify-center items-center py-10 bg-gray-50'>
                    <div className='text-center'>
                      <h4 className='text-lg font-medium text-gray-800'>No Products found</h4>
                      <p className='text-sm text-gray-500 mt-1'>
                        Please adjust your filters to see available products.
                      </p>
                    </div>
                </div>
              }
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                {
                    !loading && products && products.map(product => {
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
          </div>
        </div>
      </Layout>
    </>
  )
}

export default Shop