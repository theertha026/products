import express from 'express'
import cors from "cors"
import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
mongoose.connect(process.env.MONGO_URL)

import CategoryRouter from "./routes/category.js"
import ProductsRouter from "./routes/Product.js"
import UsersRouter from "./routes/Users.js"


const app=express()
app.use(cors())
app.use(express.json())

app.use(CategoryRouter)
app.use(ProductsRouter)
app.use(UsersRouter)




app.listen("8000",()=>console.log("server is running"))