const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:String,
    category:String,
    
    inStock:Boolean,
    createdAt:Number
})