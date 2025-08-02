const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:String,
    category:
    inStock:Boolean,
    createdAt:Number
})