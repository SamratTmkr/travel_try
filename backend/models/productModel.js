const mongoose = require('mongoose')
const { ObjectId } = mongoose.Schema

const productSchema = new mongoose.Schema({
    product_name: {
        type: String,
        required: true,
        trim: true
    },
    product_price: {
        type: Number,
        required: true
    },
    product_description: {
        type: String,
        required: true
    },
    count_in_stock: {
        type: Number,
        required: true
    },
    category: {
        type: ObjectId, //24 bit hex string
        required: true,
        ref: "Category"
    },
    rating: {
        type: Number,
        default: 0
    },
    product_image: {
        type: String,
    }
},{timestamps:true})
module.exports = mongoose.model("Product",productSchema)