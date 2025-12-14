const User=require("../model/User");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");   

exports.registerUser=async(req,res)=>{
    try{
        const {email,password}=req.body;
        let existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"Email already exists"});
        }
        const hashed = await bcrypt.hash(String(password), 10);
        const user=await User.create({email,password:hashed})
        res.json({message:"User registered successfully", user})
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

exports.loginUser=async(req, res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const isMatch=await bcrypt.compare(String(password), user.password);
        if(!isMatch){
            return res.status(400).json({message:"Invalid email or password"});
        }

        const token=jwt.sign({id:user._id,email:user.email}, process.env.JWT_SECRET, {expiresIn:"1d"});
        
        res.json({message:"Login successful", token })
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}