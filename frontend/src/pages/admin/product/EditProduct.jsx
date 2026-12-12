import React, { useEffect, useState } from 'react'
import AdminLayout from '../../../components/layouts/AdminLayout'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from "../../../common/adminAxios"
import toast from 'react-hot-toast'
import { FaTrashAlt } from "react-icons/fa";

const EditProduct = () => {
    const {register, handleSubmit, formState: {errors}, reset, setValue} =useForm()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState([])
    const [subCategories, setSubCategories] = useState([])
    const [brands, setBrands] = useState([])
    const [product, setProduct] = useState(null)
    const sizes = ['XS','S', 'M', 'L', 'XL']

    const {id} = useParams()

    const handleFile = async(e) => {
      
      try {
        const formData = new FormData()
        formData.append("image",e.target.files[0])
        const {message, data, success} = await axios.put(`/admin/products/update-gallery/${id}`,formData)

        if(success){
          setProduct(data?.product)
          toast.success(message)
        }
      } catch (error) {
        if(error.status === 400){
          toast.error(error?.response?.data?.message)
        } else {
          console.log(error.message || "Something went wrong")
        }
      }
      e.target.value = ""; 
    }
    

    const handleDelete = async (public_id) => {
      const confirmDelete = confirm("Are you sure you want to delete image?")

      if(!confirmDelete){
        return;
      }

      try {
        const {message, data, success } = await axios.delete(`/admin/products/delete-image/${id}/${public_id}`)
         if(success){
          setProduct(data?.product)
          toast.success(message)
        }
      } catch (error) {
         if(error.status === 400){
          toast.error(error?.response?.data?.message)
        } else {
          console.log(error.message || "Something went wrong")
        }
      }
    }
  
    const saveProduct = async (frmData) => {
      setLoading(true)
      try {
      const formData = new FormData();

      formData.append('name',frmData.name)
      formData.append('category',frmData.category)
      formData.append('sub_category',frmData.sub_category)
      formData.append('brand',frmData.brand)
      formData.append('is_featured',frmData.is_featured)
      formData.append('description',frmData.description)
      formData.append('price',frmData.price)
      formData.append('discount_price',frmData.discount_price)
      formData.append('qty',frmData.qty)
      formData.append('sku',frmData.sku)
      formData.append('status',frmData.status)
      formData.append('sizes',frmData.sizes)

        const {data, success, message} = await axios.put(`/admin/products/update/${id}`, formData)
        if(success){
          toast.success(message)
          navigate("/admin/products")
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
        const {data, success, message} = await axios.get("/admin/categories/all")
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

  const getSubCategories = async (categoryId, selectedSubCategory = null) => {
    try {
      const {data, success, message} = await axios.get(`/admin/sub-categories/all?category_id=${categoryId}`)
      if(success){
        setSubCategories(data?.subCategories)
        if(selectedSubCategory){
          setValue("sub_category", selectedSubCategory)
        }
      }
    } catch (error) {
      if(error.status === 400){
        toast.error(error?.response?.data?.message)
      } else {
        console.log(error.message || "Something went wrong")
      }
    }
  }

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

  const getProduct = async () => {
   try {
      const {data, success, message} = await axios.get(`/admin/products/${id}`)
      if(success){
        setProduct(data?.product)
        reset({
          name: data?.product?.name,
          category: data?.product?.category,
          brand: data?.product?.brand,
          description: data?.product?.description,
          price: data?.product?.price,
          discount_price: data?.product?.discountPrice,
          qty: data?.product?.qty,
          sku: data?.product?.sku,
          status: data?.product?.status,
          is_featured: data?.product?.isFeatured,
          sizes: data?.product?.sizes,
        })

        getSubCategories(data?.product?.category, data?.product?.subCategory)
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
    getProduct();
    getBrands();
  },[])

  return (
    <AdminLayout>
      <div className="flex justify-between py-5">
        <h2 className="text-gray-700 font-semibold text-xl">Edit Product</h2>
        <Link
          to={`/admin/products`}
          className="bg-gray-900 px-4 py-2 rounded text-white"
        >
          Back
        </Link>
      </div>
      <form onSubmit={handleSubmit(saveProduct)} className="space-y-4">
        <div className="grid grid-cols-12 gap-4">
          <div className="md:col-span-9 col-span-12 space-y-4">
            <div className="shadow-lg bg-white px-4 py-4 rounded-md">
              <div className="space-y-4">
                <div className="flex flex-col">
                  <label className="text-sm text-gray-900 mb-2">Name</label>
                  <input
                    {...register("name", {
                      required: "The name field is required",
                    })}
                    type="text"
                    className="border border-gray-200 px-3 py-2 rounded "
                    placeholder="Name"
                  />
                  {errors?.name && (
                    <p className="text-red-500">{errors?.name?.message}</p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className="text-sm text-gray-900 mb-2">
                    Description
                  </label>
                  <textarea
                    {...register("description")}
                    type="text"
                    rows={4}
                    className="border border-gray-200 px-3 py-2 rounded "
                    placeholder="Description"
                  />
                  {errors?.description && (
                    <p className="text-red-500">
                      {errors?.description?.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-6">
                    <div className="flex flex-col">
                      <label className="text-sm text-gray-900 mb-2">
                        Price
                      </label>
                      <input
                        {...register("price", {
                          required: "The price field is required",
                        })}
                        type="number"
                        className="border border-gray-200 px-3 py-2 rounded "
                        placeholder="Price"
                      />
                      {errors?.price && (
                        <p className="text-red-500">{errors?.price?.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-span-6">
                    <div className="flex flex-col">
                      <label className="text-sm text-gray-900 mb-2">
                        Discount Price
                      </label>
                      <input
                        {...register("discount_price")}
                        type="number"
                        className="border border-gray-200 px-3 py-2 rounded "
                        placeholder="Discount Price"
                      />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-6">
                    <div className="flex flex-col">
                      <label className="text-sm text-gray-900 mb-2">Qty</label>
                      <input
                        {...register("qty", {
                          required: "The qty field is required",
                        })}
                        type="number"
                        className="border border-gray-200 px-3 py-2 rounded "
                        placeholder="qty"
                      />
                      {errors?.qty && (
                        <p className="text-red-500">{errors?.qty?.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="col-span-6">
                    <div className="flex flex-col">
                      <label className="text-sm text-gray-900 mb-2">SKU</label>
                      <input
                        {...register("sku", {
                          required: "The SKU field is required",
                        })}
                        type="text"
                        className="border border-gray-200 px-3 py-2 rounded "
                        placeholder="sku"
                      />
                      {errors?.sku && (
                        <p className="text-red-500">{errors?.sku?.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-sm text-gray-900 mb-2">Status</label>
                  <select
                    {...register("status", {
                      required: "The status field is required",
                    })}
                    className="border border-gray-200 px-3 py-2 rounded "
                  >
                    <option value="active">Active</option>
                    <option value="block">Block</option>
                  </select>
                  {errors?.status && (
                    <p className="text-red-500">{errors?.status?.message}</p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className="text-sm text-gray-900 mb-2">Sizes</label>
                  <div className='flex space-x-3 items-center'> 
                  {
                    sizes && sizes.map((size, index) => 
                      <label key={index} className='flex space-x-1'>
                        <input 
                        value={size}
                        {
                          ...register('sizes')
                        }
                        type="checkbox" />
                        
                        <span>{size}</span>
                      </label>
                    )
                  }
                  </div>

                </div>
              </div>
            </div>

            <div className="shadow-lg bg-white px-4 py-4 rounded-md">
              <h2 className="text-lg font-bold mb-3">Product Gallery</h2>
              <input type="file" onChange={handleFile} />
              <div className="grid grid-cols-5 gap-2vmt-3">
                {product && product.gallery.map((image, index) => (
                  <div
                    key={index}
                    className="bg-gray-100 h-64 rounded-lg flex justify-center 
                    items-center overflow-clip relative"
                  >
                    <img src={image.url} alt="" />
                    <Link onClick={() => handleDelete(image?.publicId)} 
                    className='absolute text-red-500 right-1.5 top-1.5 cursor-pointer'>
                      <FaTrashAlt /> 
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-3 col-span-12 space-y-4">
            <div className="shadow bg-white px-4 py-4 rounded-md">
              <h2 className="text-lg font-bold mb-3">Product Category</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-900 mb-3 inline-block">
                    Category
                  </label>
                  <select
                    {...register("category", {
                      required: "Please select a category",
                    })}
                    className="border w-full border-gray-200 px-3 py-2 rounded "
                    onChange={(e) => getSubCategories(e.target.value)}
                  >
                    <option value="">Select a Category</option>
                    {categories &&
                      categories.map((category) => {
                        return (
                          <option key={category._id} value={category._id}>
                            {category.name}
                          </option>
                        );
                      })}
                  </select>
                  {errors?.category && (
                    <p className="text-red-500">{errors?.category?.message}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm text-gray-900 mb-3 inline-block">
                    Sub Category
                  </label>
                  <select
                    className="border w-full border-gray-200 px-3 py-2 rounded "
                    {...register("sub_category")}
                  >
                    <option value="">Select a Sub Category</option>
                    {subCategories &&
                      subCategories.map((subCategory) => {
                        return (
                          <option key={subCategory._id} value={subCategory._id}>
                            {subCategory.name}
                          </option>
                        );
                      })}
                  </select>
                </div>
              </div>
            </div>
            <div className="shadow bg-white px-4 py-4 rounded-md">
              <h2 className="text-lg font-bold mb-2">Product Brand</h2>
              <div>
                <label className="text-sm text-gray-900 mb-3 inline-block">
                  Brand
                </label>
                <select
                  className="border w-full border-gray-200 px-3 py-2 rounded "
                  {...register("brand")}
                >
                  <option value="">Select a brand</option>
                  {brands &&
                    brands.map((brand) => {
                      return (
                        <option key={brand._id} value={brand._id}>
                          {brand.name}
                        </option>
                      );
                    })}
                </select>
              </div>
            </div>
            <div className="shadow bg-white px-4 py-4 rounded-md">
              <h2 className="text-lg font-bold mb-3">Product Featured</h2>
              <div>
                <select
                  className="border w-full border-gray-200 px-3 py-2 rounded "
                  {...register("is_featured")}
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <button
          disabled={loading}
          className="bg-gray-900 px-4 py-2 mt-4 rounded text-white  cursor-pointer"
        >
          {loading ? "Please wait ..." : "Update"}
        </button>
        
      </form>
    </AdminLayout>
  );
}

export default EditProduct