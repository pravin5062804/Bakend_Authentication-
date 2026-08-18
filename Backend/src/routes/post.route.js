const express=require("express");
const obj=require("../controllers/auth.controller");

const router=express.Router();

router.post("/create-post",obj.createPost)


module.exports=router;