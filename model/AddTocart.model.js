const mongoose = require('mongoose')

const addTocartSchema = new mongoose.Schema({
    userid:{
        type:String,
        required:true
    },
    items:[
        {
            productId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product.model',
                required:true,
            },
            quantity:{
                type:Number,
                required:true,
                min:1,
                default:1,
            }
        }
    ]
    
},{timestamps:true})

const AddProduct = mongoose.model('AddTocart',addTocartSchema)
module.exports = AddProduct