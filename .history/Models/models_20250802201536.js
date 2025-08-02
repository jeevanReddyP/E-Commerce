const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:String,
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})
const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    address:String,
    createdAt:Number,
})