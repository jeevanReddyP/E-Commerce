const express=require("express")
const app=express()
const mongoose=require("mongoose")
const productRoute=require("./routes/productRoutes")

mongoose.connect("")
app.use(express.json())


app.listen(5000,()=>{
    console.log("Server Started at Post 5000")
})