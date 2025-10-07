import express from "express"
import { FindAllCategory,CreateCategory } from "../controller/Category.js"

const router=express.Router()
router.get("/categories",FindAllCategory)
router.post("/categories",CreateCategory)




export default router