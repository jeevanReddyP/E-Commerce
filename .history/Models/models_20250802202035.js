const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        re
    },
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})