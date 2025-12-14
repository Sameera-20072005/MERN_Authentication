const express=require("express")
const {registerUser, loginUser}=require("../controller/userController");
const authMiddleware = require("../middleware.js/authmiddleware");
const router=express.Router();
router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/profile",authMiddleware,(req,res)=>{
    res.json({message:"This is a protected route", userId:req.user});
});
module.exports=router;