const userModel= require("../models/usermodel");
const jwt=require("jsonwebtoken");


 async function registerUser(req,res){

    const {username,email,password}=req.body;
    

       const userAlreadyExits= await userModel.findOne({email});
       if(!userAlreadyExits){
         const user=userModel.create({
        username,
        email,
        password
        })

    const token=jwt.sign({
        id:user._id,
        
    },process.env.JWT_SECRET_KEY);

    
    res.cookie("token",token);
    res.status(201).json({
        message:"Ac created succesfully",

    });
       }else{
        res.status(409).json({
            message:"userAlready exits in db"
        })
       }
       

}

async function createPost(req,res){

    console.log(req.body);

    const token=req.cookies.token;
    if(!token){
        res.status(409).json({
            message:"Unauthorised access u can not create posts"
        })
    }
    try{
    const decode=jwt.verify(token,process.env.JWT_SECRET_KEY);
    res.status(200).json({
        message:"you can create posts",
        decode
    })
    }catch(err){
        res.status(401).json({
            message:"unauthorised access!"
        })
    }
    

}
module.exports={registerUser,createPost}