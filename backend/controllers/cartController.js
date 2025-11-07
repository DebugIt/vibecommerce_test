const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Handler = require("../utils/handlers")
const statusCodes = require("../utils/statusCodes")

module.exports.addToCart = async (req, res, next) => {
  try {
    const { productId } = req.body;
    const product = await Product.findById(productId);

    if (!product){
      Handler(statusCodes.NOT_FOUND, false, "Product not found", res, null);
    }

    let cartItem = await Cart.findOne({ productId });

    if (cartItem) {
      cartItem.qty += 1;
      await cartItem.save();
    } else {
      cartItem = await Cart.create({ productId, qty: 1 });
    }

    Handler(statusCodes.SUCCESS, true, "Item added to cart", res, cartItem);
  } catch (error) {
    console.error("Error adding to cart", error);
    Handler(statusCodes.INTERNAL_SERVER_ERROR, false, "Internal Server Error", res, null);
  }
};


module.exports.removeFromCart = async (req, res, next) => {
  try {
    const removeItem = await Cart.findByIdAndDelete(req.params.id)
    if(removeItem){
      Handler(statusCodes.SUCCESS, true, 'Item removed from cart', res, null) 
    }        
  } catch (error) {
    console.error("500: Error in remove from cart", error)
    Handler(statusCodes.INTERNAL_SERVER_ERROR, false, 'Internal Server Error', res, null)  
  }
}

module.exports.fetchCart = async (req, res, next) => {
  try {
    const items = await Cart.find().populate("productId")
    const validItems = items.filter(i => i.productId)

    const formatted = validItems.map(i => ({
      _id: i._id,
      name: i.productId.name,
      price: i.productId.price,
      image: i.productId.image,
      qty: i.qty,
    }));

    const total = formatted.reduce((acc, i) => acc + i.price * i.qty, 0)

    Handler(statusCodes.SUCCESS, true, "Cart fetched successfully", res, {
      items: formatted, total,
    });
  } catch (error) {
    console.error("500: Error in fetching cart", error);
    Handler(statusCodes.INTERNAL_SERVER_ERROR, false, "Internal Server Error", res, null)
  }
};



module.exports.checkout = async (req, res, next) => {
  try {
    const { cartItems } = req.body;
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return Handler(statusCodes.BAD_REQUEST, false, "No cart items provided", res)
    }
    const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    console.log("total........", total)
    console.log("cartitems........", cartItems)
    Handler(statusCodes.SUCCESS, true, "Checkout successful", res, {
      total, timestamp: new Date(),
    })
  } catch (error) {
    console.error("Checkout error:", error);
    return Handler(statusCodes.INTERNAL_SERVER_ERROR, false, "Server error", res);
  }
};