const express=require("express")

const authcontroller=require("../controller/auth.controller")
const  authmiddleware  = require("../middleware/auth.middleware")

const router=express.Router()

router.post("/register",authcontroller.registeruser)

router.post("/login",authcontroller.loginuser)

router.post("/logout",authcontroller.logoutuser)

router.get("/get-me",authmiddleware.authmiddleware,authcontroller.getdetails)

module.exports=router