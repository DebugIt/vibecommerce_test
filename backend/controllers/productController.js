const Product = require('../models/Product');
const Handler = require("../utils/handlers")
const statusCodes = require("../utils/statusCodes")

module.exports.getProducts = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 10
        const page = parseInt(req.query.page) || 1
        const search = req.query.search || ""
        const skip = (page - 1) * limit
        const id = req.query.id || null
        
        const query = search ? {
            $or: [
                { name: { $regex: search, $options: 'i' } },
            ], 
        } : {}

        if(id){
            query._id = id
        }

        const totalEnteries = await Product.countDocuments(query)
        const products = await Product.find(query).sort({ updatedAt: -1 }).skip(skip).limit(limit)

        if(products.length === 0){
            Handler(statusCodes.NOT_FOUND, false, "404 : No Products found", res, null)
        }
        else{
            Handler(statusCodes.SUCCESS, true, "Products fetched Successfully", res, {
                data: products,
                pagination: {
                    totalEnteries: totalEnteries,
                    totalPages: Math.ceil(totalEnteries / limit),
                    currentPage: page,
                    pageSize: products.length
                }
            })
        }   

    } catch (error) {
        console.log("Error in Get All Products", error)
        Handler(statusCodes.INTERNAL_SERVER_ERROR, false, "Internal Server Error", res, null)
    }
}

module.exports.createProduct = async (req, res, next) => {
    try {
        const { name, price, image } = req.body
        
        const mock = [
            { name: "Kurta", price: 999, image: "https://www.houseofchikankari.in/cdn/shop/products/House-Of-Chikankari-Zaman-Chikankari-Cotton-Straight-Men-Kurta-White-And-Green-00004.jpg?v=1754584412&width=1080" },
            { name: "Shirt", price: 499, image: "https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?cs=srgb&dl=pexels-jeffreyreed-769749.jpg&fm=jpg" },
            { name: "Jeans", price: 1499, image: "https://t3.ftcdn.net/jpg/04/83/25/50/360_F_483255019_m1r1ujM8EOkr8PamCHF85tQ0rHG3Fiqz.jpg" },
        ];
        await Product.insertMany(mock);

        const newProd = await new Product({
            name,
            price,
            image
        }).save()
        
        if(newProd){
            Handler(statusCodes.CREATED, true, "Product created successfully", res, null)
        }
        else{
            Handler(statusCodes.BAD_REQUEST, false, "Failed to create product", res, null)
        }
    } catch (error) {
        console.log("Error in Create Product", error)
        Handler(statusCodes.INTERNAL_SERVER_ERROR, false, "Internal Server Error", res, null)
    }
}