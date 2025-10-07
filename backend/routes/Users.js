import express from "express"
import { CreateUsers, FindAllUser ,Login} from "../controller/User.js"


const router=express.Router()
router.get("/users",FindAllUser)
router.post("/users",CreateUsers)
router.post("/login",Login)


export default router