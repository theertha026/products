import mongoose from "mongoose";

const CategoriesSchema=new mongoose.Schema({
    categories:String,
    image:String
})

export const CategoriesModel=mongoose.model("categories",CategoriesSchema);