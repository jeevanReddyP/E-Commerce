const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        typeString,
    },
    category:String,
    price:Number,
    inStock:Boolean,
    createdAt:Number
})