import mongoose from "mongoose";

const ProductSchema=new mongoose.Schema({
    name:String,
    price:Number,
    image:String,
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"categories"
    }
})

export const ProductModel=mongoose.model("Products",ProductSchema);