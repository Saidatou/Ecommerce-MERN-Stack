import mongoose, { Schema } from "mongoose";

const brandSchema = new Schema(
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

const Brand = mongoose.model('Brand',brandSchema)

export default Brand