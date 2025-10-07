
import { CategoriesModel } from "../models/CateogryModel.js"

export const FindAllCategory=async(req,res)=>{
      const categories=await CategoriesModel.find({})
      res.json(categories)
}


export const CreateCategory=async(req,res)=>{
      const {categories,image}=req.body
      CategoriesModel.create({categories,image})
    res.send("category created")
}