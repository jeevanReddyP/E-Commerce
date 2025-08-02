const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        tyString,
    },
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})