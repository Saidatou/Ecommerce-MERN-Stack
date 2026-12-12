import mongoose, { Schema } from "mongoose";

const subCategorySchema = new Schema(
    {
        name:{
            type: String,
            required: true
        },
        category:{
            type: Schema.Types.ObjectId,
            ref:"Category",
            required: true
        },
        status:{
            type: String,
            enum: ['active','block'],
            default:'active'
        },
    }
    ,
    {timestamps:true}
)

const SubCategory = mongoose.model('SubCategory',subCategorySchema)

export default SubCategory