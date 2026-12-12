import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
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
        subCategory:{
            type: Schema.Types.ObjectId,
            ref:"SubCategory"
        },
        brand:{
            type: Schema.Types.ObjectId,
            ref:"Brand",
            default: null
        },
        price:{
            type: Number,
            required:true
        },
        discountPrice:{
            type: Number
        },
        qty:{
            type: Number,
            required:true
        },
        sku:{
            type: String,
            required: true
        },
        description:{
            type: String
        },
        sizes:[
            {
                type: String,
                required: true
            }
        ],
        gallery:[
            {
               url:{
                 type: String,
                required: true
               },
               publicId:{
                 type: String,
                required: true
               },
            }
        ],

        isFeatured:{
            type: String,
            enum: ['yes','no'],
            default:'no'
        },
        status:{
            type: String,
            enum: ['active','block'],
            default:'active'
        }
    }
    ,
    {timestamps:true}
)

const Product = mongoose.model('Product', productSchema)

export default Product