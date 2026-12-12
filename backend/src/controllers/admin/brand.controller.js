import Brand from "../../models/brand.model.js";

const createBrand = async (req,res) => {
    try {
        // Validate Request
        const {name, status} = req.body

         if([name, status].some((field) => field?.trim() === "" )) {
            return res.status(400).json({
                success:false,
                message:"name and status field are required.",
                data:{}
            });
        }

        const brand = Brand.create({
            name,
            status
        })

        return res.status(200).json({
            success:true,
            message:"Brand added successfully",
            data:{
                brand: brand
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

const updateBrand = async (req,res) => {
    try {
        const {id} = req.params

        // Validate Request
        const {name, status} = req.body

         if([name, status].some((field) => field?.trim() === "" )) {
            return res.status(400).json({
                success:false,
                message:"name and status field are required.",
                data:{}
            });
        }

        const brand = await Brand.findById(id)

        if(!brand){
            return res.status(404).json({
                success:false,
                message:" Brand not found.",
                data:{}
            });
        }

        await Brand.updateOne(
        {
            _id:id
        },
        {
            name,
            status
        })

        const updateBrand = await Brand.findById(id)

        return res.status(200).json({
            success:true,
            message:"Brand updated successfully",
            data:{
                brand: updateBrand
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

const getBrand = async (req,res) => {
    try {
         const {id} = req.params
        // Validate Request
        
         const brand = await Brand.findById(id)

        if(!brand){
            return res.status(404).json({
                success:false,
                message:" Brand not found.",
                data:{}
            });
        }

       
        return res.status(200).json({
            success:true,
            message:"Brand found",
            data:{
                brand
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

const deleteBrand = async (req,res) => {
try {
         const {id} = req.params
        // Validate Request
        
         const brand = await Brand.findById(id)

        if(!brand){
            return res.status(404).json({
                success:false,
                message:" Brand not found.",
                data:{}
            });
        }

        await Brand.deleteOne(
        {
            _id:id
        }
    )


        return res.status(200).json({
            success:true,
            message:"Brand deleted successfully",
            data:{}
        });

    } catch (error) {
       return res.status(500).json({
            success:false,
            message: error.message || " Something went wrong",
            data:{}
        }); 
    }
} 

const getAllBrands = async (req,res) => {
try {
        const brands = await Brand.find()

        return res.status(200).json({
            success:true,
            message:" Brands found",
            data:{
                brands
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
    createBrand,
    updateBrand,
    getBrand,
    deleteBrand,
    getAllBrands
}