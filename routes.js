const express = require("express");
const routes = express.Router();
const userConroller = require("./controller/userController");
const productController = require("./controller/productController");
const cartController = require("./controller/cartController");

routes.post("/register",userConroller.register);
routes.post("/login",userConroller.login);
routes.post("/products",productController.createProduct);
routes.get("/getproducts",productController.getProducts);
routes.delete("/deleteproduct/:id",productController.deleteProduct);
routes.put("/updateproduct/:id",productController.updateProduct);
routes.post("/addtocart",cartController.addToCart);
routes.get("/getcart/:userId",cartController.getCart);








module.exports=routes