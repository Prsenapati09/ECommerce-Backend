const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:true,
        min:[3,"Minimum 3 character"],
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['Admin','User'],
        default:'User',
    }
},{timestamps:true})

const user = mongoose.model('Auth',userSchema)
module.exports = user
