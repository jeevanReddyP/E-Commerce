const express=require("express")
const app=express()
 const mongoose=require("mong")
app.use(express.json())


app.listen(5000,()=>{
    console.log("Server Started at Post 5000")
})