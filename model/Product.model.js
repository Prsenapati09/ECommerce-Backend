const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true,
        min:[4,"Name must be more thean 4 character"]
    },
    quantity:{
        type:Number,
        min:[1,"Quantity must be greater than 1"],
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    description:{
        type:String,
        required:true,
        max:[200,"Description lenth less than 200 chharacter "]
    },
    category:{
        type:String,
        required:true,
    },
    color:{
        type:Array,
        required:true,
    },
    ProductImage:{
        type:String,
        required:true
    }
},{timestamps:true})

const Product = mongoose.model('Products',productSchema)
module.exports = Product