const mongoose = require("mongoose")
require('dotenv').config()

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/ecomcart").then(() => {
    console.log("DB connected ")
}).catch((err) => {
    console.log("DB connection error:", err)
})