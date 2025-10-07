import express from "express"
import { FindAllproducts,CreateProducts, GetData } from "../controller/Product.js"


const router=express.Router()
router.get("/products",FindAllproducts)
router.post("/products",CreateProducts)
router.get("/products/:name",GetData)

export default router