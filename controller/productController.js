const Product = require('../models/productModel');

exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, category, image } = req.body;
        const newProduct = new Product({ name, description, price, category, image });
        await newProduct.save();
        res.status(201).json({ message: 'Product created successfully', product: newProduct });
    }
    catch (error) {
        console.error("Create Product Error:", error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.getProducts = async (req,res) =>{
    try{
        const products = await Product.find();
        res.status(200).json(products);


    }
    catch(error){
        console.error("Get products Error:",error);
        res.status(500).json({message:'Internal server error'});
    }

}
exports.deleteProduct = async (req,res) =>{
    try{
        const {id}=req.params;
        const deleteProduct =await Product.findByIdAndDelete(id);
        if(!deleteProduct){
            return res.status(404).json({message:'Product not found'});


        }
        res.status(200).json({message:'Product deleted successfully'});

    }catch(error){
        console.error("Delete Product Error:",error);
        res.status(500).json({message:'Internal server error'});
}
}

exports.updateProduct = async (req, res) => {
    try{
        const {id} = req.params;
        const {name, description, price, category, image} = req.body;
        const updatedProduct = await Product.findByIdAndUpdate(id, {name, description, price, category, image}, {new: true});
        if(!updatedProduct){
            return res.status(404).json({message:'Product not found'});
        }
        res.status(200).json({message:'Product updated successfully', product: updatedProduct});
    }catch(error){
        console.error("Update Product Error:",error);
        res.status(500).json({message:'Internal server error'});
    }
}