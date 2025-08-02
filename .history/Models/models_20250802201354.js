const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:String,
    category:String,
    price:
    inStock:Boolean,
    createdAt:Number
})