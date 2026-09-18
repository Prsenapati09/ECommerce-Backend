const mongoose = require('mongoose')

const reviewSchema = mongoose.Schema({
    productid:{
        type:String,
        required: true
    },
    reviews:[
        {
            userid:{
                type:String,
                required:true
            },
            comment:{
                type:String,
                required:true,
                max:[100,"Maximum 100 characters"]
            }
        }
    ]
})

const reviews = mongoose.model('Reviews',reviewSchema)
module.exports = reviews
