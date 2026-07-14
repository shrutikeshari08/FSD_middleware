import express from "express";
import { m1 }  from "./middleware/agemiddleware.js";
const app=express();
const port=3006;
//app.use(m1);
app.get("/msg", m1, (req,res)=>{
res.send("welcome to middleware page");
})
app.get("/msg1", (req,res)=>{
res.send("hello user");
})
app.listen(port, ()=>{
    console.log(`server is running on port ${port}`);
})
