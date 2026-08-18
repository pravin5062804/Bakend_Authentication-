const mongoose=require("mongoose");

async function connectDB() {
    try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connected successfully");
    }catch(err){
        console.log("Failed to connect DB",err);
        
    }

}

module.exports=connectDB;