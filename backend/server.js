import express from 'express'

const app=express()
app.use(express.json())

const products=[]

app.get("/products",(req,res)=>{
    res.json(products)
})

app.post("/products",(req,res)=>{

    const {name,price,image}=req.body

    products.push({name,price,image})

    res.send("product created")

})

 

app.listen("8000",()=>console.log("server is running"))