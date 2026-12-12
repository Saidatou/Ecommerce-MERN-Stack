import { deleteImage, uploadCloudinary } from "../../helpers/cloudinary.js";
import Product from "../../models/product.model.js";

const createProduct = async (req, res) => {
    try {
        //Validate request
        const {
            name, 
            category, 
            sub_category, 
            brand, 
            description, 
            qty,
            price,
            discount_price,
            sku,
            is_featured,
            sizes,
            status
        } = req.body

        if(
            name.trim() === "" || 
            category.trim() === "" ||
            sku.trim() === "" ||
            price === undefined ||
            qty === undefined 
        ){
            return res.status(400).json({
                success:false,
                message:"Name, Category, Sku, Price, Qty field are required.",
                data:{}
            });
        }

        const sizeArray = sizes ? sizes?.split(",") : []

        //save images here
        const gallery = []
        if(req?.files){
            for(const file of req?.files){
                if(file?.path){
                    const response = await uploadCloudinary(file?.path)
                    gallery.push({
                        url: response?.url,
                        publicId: response?.public_id
                    })
                }
            }
        }

        const product = await Product.create({
            name, 
            category, 
            subCategory: sub_category? sub_category:null, 
            brand : brand ? brand :  null, 
            description : description ? description : null, 
            qty,
            price,
            discountPrice: discount_price ?  discount_price : null,
            sku,
            isFeatured: is_featured,
            sizes: sizeArray,
            status,
            gallery
        })

        return res.status(200).json({
                success:true,
                message:"Product added successfully",
                data:{
                    product
                }
            });
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
}  
const getProduct = async (req, res) => {
    try {
        const {id} = req.params

        const product = await Product.findById(id)

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found",
                data:{}
            });
        }

        return res.status(200).json({
            success:true,
            message:"Product found",
            data:{
                product
            }
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
}  

// ceci est la version de tchatGPT

// const updateProduct = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const {
//       name,
//       category,
//       sub_category,
//       brand,
//       description,
//       qty,
//       price,
//       discount_price,
//       sku,
//       is_featured,
//       sizes,
//       status
//     } = req.body;

//     if (
//       !name?.trim() ||
//       !category?.trim() ||
//       !sku?.trim() ||
//       price === undefined ||
//       qty === undefined
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, Category, Sku, Price, Qty field are required.",
//         data: {}
//       });
//     }

//     const productExist = await Product.findById(id);

//     if (!productExist) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found",
//         data: {}
//       });
//     }

//     const sizeArray = sizes
//       ? sizes.split(",").map(s => s.trim())
//       : [];

//     const product = await Product.findByIdAndUpdate(
//       id,
//       {
//         $set: {
//           name,
//           category,
//           subCategory: sub_category || null,
//           brand: brand || null,
//           description: description || null,
//           qty: Number(qty),
//           price: Number(price),
//           discountPrice: discount_price ? Number(discount_price) : null,
//           sku,
//           isFeatured: is_featured === "yes" || is_featured === true,
//           sizes: sizeArray,
//           status
//         }
//       },
//       { new: true }
//     );

//     return res.status(200).json({
//       success: true,
//       message: "Product updated successfully",
//       data: { product }
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Something went wrong",
//       data: {}
//     });
//   }
// };

const updateProduct = async (req, res) => {
     try {
        const {id} = req?.params
        //Validate request
        const {
            name, 
            category, 
            sub_category, 
            brand, 
            description, 
            qty,
            price,
            discount_price,
            sku,
            is_featured,
            sizes,
            status
        } = req.body

        if(
            name.trim() === "" || 
            category.trim() === "" ||
            sku.trim() === "" ||
            price === undefined ||
            qty === undefined 
        ){
            return res.status(400).json({
                success:false,
                message:"Name, Category, Sku, Price, Qty field are required.",
                data:{}
            });
        }

        const productExist = await Product.findById(id)

        if(!productExist){
           return res.status(404).json({
                success:false,
                message:"Product not found",
                data:{}
            }); 
        }

        //  const sizeArray = sizes ? sizes?.split(",") : []

        

        // await Product.uploadOne(
        //     {
        //         _id: id
        //     },
        //     {
        //         $set:{
        //             name, 
        //             category, 
        //             subCategory: sub_category? sub_category:null, 
        //             brand : brand ? brand :  null, 
        //             description : description ? description : null, 
        //             qty,
        //             price,
        //             discountPrice: discount_price ?  discount_price : null,
        //             sku,
        //             isFeatured: is_featured,
        //             sizes: sizeArray,
        //             status
        //         }
        //     }
        // )
        // const product = await Product.findById(id)


        const product = await Product.findByIdAndUpdate(
            id,
            {
                $set: {
                name,
                category,
                subCategory: sub_category || null,
                brand: brand && brand !== "null" ? brand : null,
                description: description || null,
                qty: Number(qty),
                price: Number(price),
                discountPrice: discount_price && !isNaN(discount_price)
                            ? Number(discount_price)
                            : null,
                sku,
                isFeatured: is_featured,
                sizes: sizes ? sizes.split(",").map(s => s.trim()) : [],
                status
                }
            },
            { new: true }
            );

        
        //save images here
        // const gallery = []
        // if(req?.files){
        //     for(const file of req?.files){
        //         if(file?.path){
        //             const response = await uploadCloudinary(file?.path)
        //             gallery.push({
        //                 url: response?.url,
        //                 publicId: response?.public_id
        //             })
        //         }
        //     }
        // }

       

        return res.status(200).json({
            success:true,
            message:"Product updated successfully",
            data:{
                product
            }
        });
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
}  


const getProducts = async (req, res) => {
     try {
        const products = await Product.find().sort({createdAt: -1}).populate('category')

        return res.status(200).json({
            success:true,
            message:"Products found",
            data:{
                products
            }
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
}  

const deleteProduct = async (req, res) => {
    try {
    const {id} = req?.params
    const product= await Product.findById(id)

        if(!product){
           return res.status(404).json({
                success:false,
                message:"Product not found",
                data:{}
            }); 
        }

        // first delete product images
        if(product.gallery){
            for(const image of product.gallery){
                const public_id = image?.publicId
                await deleteImage(public_id)
            }
        }

        //delete product from db
        await product.deleteOne({ 
                _id: id
        })

        return res.status(200).json({
                success:true,
                message:"Product deleted successfully",
                data:{
                    product
                }
            });

    } catch (error) {
       return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
} 

const updateGallery = async (req, res) => {
    try {
        const {id} = req.params

        const product = await Product.findById(id)

        if(!product){
           return res.status(404).json({
                success:false,
                message:"Product not found",
                data:{}
            }); 
        }

        const filePath = req?.file?.path
        if(filePath){
            const response = await uploadCloudinary(filePath)
            product.gallery.push({
                publicId: response?.public_id,
                url: response?.url
            })
        }

        await product.save()

         return res.status(200).json({
            success:true,
            message:"Gallery updated successfully",
            data:{
                product
            }
        });
        
    } catch (error) {
       return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
}

const deleteProductImage = async (req, res) => {
    try {
        const {id, public_id} = req.params

        const product = await Product.findById(id)

        if(!product){
           return res.status(404).json({
                success:false,
                message:"Product not found",
                data:{}
            }); 
        }

        const fileExist = product.gallery.some((img) => img.publicId === public_id)
        
        if(!fileExist){
            return res.status(404).json({
                success:false,
                message:"Image not found",
                data:{}
            }); 
        }
        
        product.gallery = product.gallery.filter((img) => img.publicId !== public_id)
        await deleteImage(public_id)
        await product.save()



         return res.status(200).json({
            success:true,
            message:"Image delete successfully",
            data:{
                product
            }
        });
        
    } catch (error) {
       return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
}

export {
    createProduct,
    updateProduct,
    getProduct,
    getProducts,
    deleteProduct,
    updateGallery,
    deleteProductImage
}