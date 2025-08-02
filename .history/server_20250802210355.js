const express=require("express")
const app=express()
const mongoose=require("mongoose")
const productRoute=require("./routes/productRoutes")

mongoose.connect("mongodb://127.0.0.1:27017/")
.then(()=>console.log("Connected to MongoDB"))
.catch((err)=>console.log("Could not connect to MongoDB...",err))
app.use(express.json())
app.use('/api',productRoute)


app.listen(5000,()=>{
    console.log("Server Started at Post 5000")
})