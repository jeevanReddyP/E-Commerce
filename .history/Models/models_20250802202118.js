const mongoose=require("mongoose")

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    category:{
        type:String,
        
    }
    price:Number,
    inStock:Boolean,
    createdAt:Number
})