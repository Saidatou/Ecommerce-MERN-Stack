//Latest products
import Product from './../models/product.model.js';

const latestProducts = async (req, res) => {
     try {
        const products = await Product.find()
                                    .sort({createdAt: -1})
                                    .limit(5)

        return res.status(200).json({
            success:true,
            message:"Products fetched successfully",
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
//Featured products

const featuredProducts = async (req, res) => {
     try {
        const products = await Product.find({
                                        isFeatured: "yes"
                                    })
                                    .sort({createdAt: -1})
                                    .limit(5)

        return res.status(200).json({
            success:true,
            message:"Products fetched successfully",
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

const getProducts = async (req, res) => {
    try {
        const {category, subCategory, brand, price} = req.query

        let filter = {}

        const priceMap = {
            "under-50" : {$lt: 50},
            "50-100" : {$gte:50, $lte: 100},
            "above-100" : {$gt: 100},
        }

        // Filter by category

        if(category){
            filter.category = category
        }

        // Filter by sub categories

        if(subCategory){
            filter.subCategory = {
                $in: subCategory.split(",")
            }
        }

        // Filter by brand

        if(brand){
            filter.brand = {
                $in: brand.split(",")
            }
        }

        // Filter by price

        if(price){
            filter.price = priceMap[price]
        }

        const products = await Product.find(filter).sort({createdAt: -1})
                                    
        return res.status(200).json({
            success:true,
            message:"Products fetched successfully",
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

const getProduct = async (req, res) => {
    try {
        const {id} = req.params

        const product = await Product.findOne({
            _id: id,
            status:"active"
        })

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


export{
    featuredProducts,
    latestProducts,
    getProducts,
    getProduct,
}