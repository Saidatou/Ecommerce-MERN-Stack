import Category from "../../models/category.model.js";


const createCategory = async (req,res) => {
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

        const category = Category.create({
            name,
            status
        })

        return res.status(200).json({
            success:true,
            message:"Category added successfully",
            data:{
                category:category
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
const updateCategory = async (req,res) => {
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

        const category = await Category.findById(id)

        if(!category){
            return res.status(404).json({
                success:false,
                message:" Category not found.",
                data:{}
            });
        }

        await Category.updateOne(
        {
            _id:id
        },
        {
            name,
            status
        })

        const updateCategory = await Category.findById(id)

        return res.status(200).json({
            success:true,
            message:"Category updated successfully",
            data:{
                category: updateCategory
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
const getCategory = async (req,res) => {
    try {
         const {id} = req.params
        // Validate Request
        
         const category = await Category.findById(id)

        if(!category){
            return res.status(404).json({
                success:false,
                message:" Category not found.",
                data:{}
            });
        }
       
        return res.status(200).json({
            success:true,
            message:"Category found",
            data:{
                category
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
const deleteCategory = async (req,res) => {
try {
        const {id} = req.params

        const category = await Category.findById(id)

        if(!category){
            return res.status(404).json({
                success:false,
                message:" Category not found.",
                data:{}
            });
        }

        await Category.deleteOne(
        {
            _id:id
        }
    )


        return res.status(200).json({
            success:true,
            message:"Category deleted successfully",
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
const getAllCategories = async (req,res) => {
try {
        const categories = await Category.find()

        return res.status(200).json({
            success:true,
            message:" Categories found",
            data:{
                categories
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
    createCategory,
    updateCategory,
    getCategory,
    deleteCategory,
    getAllCategories
}