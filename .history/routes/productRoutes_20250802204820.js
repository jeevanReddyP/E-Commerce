const express=require("express")
const router=express.Router();
const productController=require("../controllers/productController")

router.post("/products",productController.creatProduct)
router.get("/products",productController.getProduct)
router.put("/products/:id",productController.updateProduct)
router.delete("/products/:id",productController.deleteProduct)

module.exports=router