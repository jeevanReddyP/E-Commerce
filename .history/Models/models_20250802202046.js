const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:
    },
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})