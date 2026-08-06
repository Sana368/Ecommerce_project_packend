const Cart = require('../models/cartModel');

exports.addToCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;
        const cart = await Cart.findOne({ userId, productId });
        if (cart) {
            cart.quantity += 1;
            await cart.save();
            return res.status(200).json({ message: 'Product quantity updated in cart', cart });
        }else{
            const newCart = new Cart({ userId, productId });
            await newCart.save();
            return res.status(201).json({ message: 'Product added to cart', cart: newCart });
        }
        
    } catch (error) {
        console.error("Add to Cart Error:", error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.getCart= async (req, res) => {
    try{

        const { userId } = req.params;
        const cartItem= await Cart.find({ userId }).populate('productId');
        res.status(200).json(cartItem);
    } catch (error) {
        console.error("Get Cart Error:", error);
        res.status(500).json({ message: 'Internal server error' });
    }
}