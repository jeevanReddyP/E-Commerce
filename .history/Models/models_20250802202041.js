const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        require
    },
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})