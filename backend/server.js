const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
require("./connection/connectDb")

const app = express();
app.use(cors());
app.use(express.json());

const productRouter = require("./routes/product")
const cartRouter = require("./routes/cart")

app.use('/api/v1/products', productRouter);
app.use('/api/v1/cart', cartRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
