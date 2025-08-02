const Product=require("../Models/productModels")

exports.creatProduct=async(req,res)=>{
    try {
        const product=new Product(req.body);
        await product.save();
        res.jso
    } catch (error) {
        
    }
}