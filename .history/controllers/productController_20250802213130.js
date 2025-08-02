const product = require("../Models/productModels");
const Product=require("../Models/productModels")

exports.creatProduct=async(req,res)=>{
    try {
        const product=new Product(req.body);
        await product.save();
        res.json(product)
    } catch (error) {
        res.status(400).json({Msg:"Error Creating Product"})
    }
}
exports.getProduct=async(req,res)=>{
    try {
        const products=await Product.find();
        res.json(products);
    } catch (error) {
        res.status(400).json({Msg:"Erorr Fetching Data"})
    }
}
exports.updateProduct=async(req,res)=>{
    try {
        const productId=req.params.productId
        const product=await Product.findByIdAndUpdate(productId, req.body,{new:true})
        if(!product){
            res.status(404).json({Msg:"404 Product Not Found"})
        }else{
            res.json(product)
        }
    } catch (error) {
        res.status(400).json({Msg:"Error Updating Product"})
    }
}
exports.deleteProduct=async(req,res)=>{
    try {
        const productId=req.params.productId;
        console.log(productId)
        await product.findByIdAndRemove(productId)
        res.json({Msg:"Product Deleted Successfully"})
    } catch (error) {
        res.status(404).json({Msg:"404 Product Not Found"})
    }
}