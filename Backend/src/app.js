const express = require("express");
const authRoutes=require("./routes/auth.route");
const cookieparser=require("cookie-parser");
const postRoute=require("./routes/post.route");

const app=express();

app.use(cookieparser());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/auth",postRoute);


module.exports=app;