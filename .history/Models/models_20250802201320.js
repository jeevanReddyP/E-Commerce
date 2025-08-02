const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:String,
    
    inStock:Boolean,
    createdAt:Number
})