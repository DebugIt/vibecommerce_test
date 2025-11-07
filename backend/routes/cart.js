const cartRouter = require('express').Router();
const cartController = require('../controllers/cartController');
const handleAsync = require('../utils/handleAsync');


cartRouter.get('/get/cart', handleAsync(cartController.fetchCart));
cartRouter.post("/add/product", handleAsync(cartController.addToCart));
cartRouter.delete('/remove/product/:id', handleAsync(cartController.removeFromCart));
cartRouter.post('/checkout', handleAsync(cartController.checkout));

module.exports = cartRouter;
