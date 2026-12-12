import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema(
    {
        name:{
            type: String,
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

const Category = mongoose.model('Category',categorySchema)

export default Category