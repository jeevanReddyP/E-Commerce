const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:String,
    email:String,
    address:String,
    inStock:Boolean,
    createdAt:Number
})