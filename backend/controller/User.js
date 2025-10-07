import {UserModel} from "../models/UserModel.js"
 export const FindAllUser=async(req,res)=>{
    const Users=await UserModel.find({})
res.json(Users)
 }

 export const CreateUsers=async(req,res)=>{
    const {email,password}=req.body
    UserModel.create({email,password})
    res.send("users created")
 } 


 export const Login=async(req,res)=>{
    const {email,password}=req.body

    const _user=await UserModel.findOne({email:email})

    console.log(_user)

    if(_user){

        if(_user.password==password){
           return res.send("user logined")
        }
        else{
         return   res.status(401).send("invalid credentails")
        }
    }

    res.status(401).send("user not found")
 }