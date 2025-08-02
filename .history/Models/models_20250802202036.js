const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        requ
    },
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})