import { ProductModel } from "../models/ProductModel.js"
import { CategoriesModel } from "../models/CateogryModel.js"
export const FindAllproducts=async(req,res)=>{
    const Products=await ProductModel.find({}).populate("category").exec()
    res.json(Products)

}
export const CreateProducts=async(req,res)=>{
 const {name,price,image,category}=req.body
     const product=ProductModel.create({name,price,image,category})
    res.send("product created")
}

export const GetData=async(req,res)=>{
    const {name}=req.params
    const category=await CategoriesModel.findOne({categories:name})
    const product=await ProductModel.find({category:category._id}).populate("category").exec()
    res.json(product)
}
