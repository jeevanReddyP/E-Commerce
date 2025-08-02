const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        r
    },
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})