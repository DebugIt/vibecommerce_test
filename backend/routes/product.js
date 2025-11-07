const productRouter = require('express').Router();
const productController = require('../controllers/productController');
const handleAsync = require("../utils/handleAsync")

productRouter.get('/get/products', handleAsync(productController.getProducts));
productRouter.post('/create/product', handleAsync(productController.createProduct));

module.exports = productRouter;