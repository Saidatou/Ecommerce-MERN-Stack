import SubCategory from "../../models/subCategory.model.js";



const createSubCategory = async (req,res) => {
    try {
        // Validate Request
        const {name,category, status} = req.body

         if([name, status, category].some((field) => field?.trim() === "" )) {
            return res.status(400).json({
                success:false,
                message:"name, status and Category fields are required.",
                data:{}
            });
        }

        const subCategory = SubCategory.create({
            name,
            status,
            category
        })

        return res.status(200).json({
            success:true,
            message:"Sub Category added successfully",
            data:{
                category:subCategory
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
const updateSubCategory = async (req,res) => {
    try {
        const {id} = req.params

        // Validate Request
       const {name,category, status} = req.body

         if([name, status, category].some((field) => field?.trim() === "" )) {
            return res.status(400).json({
                success:false,
                message:"name, status and Category fields are required.",
                data:{}
            });
        }

        const subCategory = await SubCategory.findById(id)

        if(!subCategory){
            return res.status(404).json({
                success:false,
                message:" Sub Category not found.",
                data:{}
            });
        }

        await SubCategory.updateOne(
        {
            _id:id
        },
        {
            name,
            status,
            category
        })

        const updateSubCategory = await SubCategory.findById(id)

        return res.status(200).json({
            success:true,
            message:"Sub Category updated successfully",
            data:{
                updateSubCategory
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

const getSubCategory = async (req,res) => {
    try {
         const {id} = req.params
        // Validate Request
        
         const subCategory = await SubCategory.findById(id)

        if(!subCategory){
            return res.status(404).json({
                success:false,
                message:" Sub Category not found.",
                data:{}
            });
        }
       
        return res.status(200).json({
            success:true,
            message:"Sub Category found",
            data:{
                subCategory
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
const deleteSubCategory = async (req,res) => {
try {
        const {id} = req.params

         const subCategory = await SubCategory.findById(id)

        if(!subCategory){
            return res.status(404).json({
                success:false,
                message:" Sub Category not found.",
                data:{}
            });
        }

        await SubCategory.deleteOne(
        {
            _id:id
        }
    )


        return res.status(200).json({
            success:true,
            message:"Sub Category deleted successfully",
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

const getAllSubCategories = async (req,res) => {
try {
        const {category_id} = req.query
        let filter = {}
        if (category_id){
            filter.category = category_id
        }
        const subCategories = await SubCategory.find(filter).populate("category")

        return res.status(200).json({
            success:true,
            message:" Sub Categories found",
            data:{
                subCategories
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
    createSubCategory,
    updateSubCategory,
    getSubCategory,
    deleteSubCategory,
    getAllSubCategories
}