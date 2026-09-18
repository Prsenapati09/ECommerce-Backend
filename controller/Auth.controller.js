const model = require("../model/Auth.model")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const Register = async (req,res)=>{
    try {

        const {userName,email,password} = req.body

        const isUserExist = await model.findOne({userName})
        if(isUserExist){
            res.status(400).json({
                sucess:false,
                message:"User is exist .try with New user !"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password,salt)
        const user = await model.create({
            userName,
            email,
            password:hashPassword})

        if(!user){
            res.status(400).json({
                sucess:false,
                message:"User not created"
            })
        }

        res.status(201).json({
            sucess:true,
            message:"User Register Sucessfully"
        })
        
    } catch (error) {
        res.status(500).json({
            sucess:false,
            message:"Something Went Wrong ",
        })
        console.log(error)
    }
}

const Login = async (req,res)=>{
    try {
        const {email,password} = req.body
    
        const findUser = await model.findOne({email})
        if(!findUser){
            res.status(404).json({
                sucess:false,
                message:" User Not found !"
            })
        }
        const checkPassword = await bcrypt.compare(password,findUser.password)
        if (!checkPassword){
            res.status(400).json({
                sucess:false,
                message:"Incorrect password"
            })
        }

        const payload ={
            id:findUser.id,
            username:findUser.userName,
            email:findUser.email,
            role :findUser.role
        }

        const token = await jwt.sign(payload,process.env.JWT_SEC) 
        res.status(200).json({
            sucess:true,
            mesage:"Login Sucessfully 🎉",
            token:token
        })
    } catch (error) {
        res.status(500).json({
            sucess:false,
            message:"Something Went Wrong ",
        })
        console.log(error)
    }

}

const updatePassword = async (req,res)=>{
    const password = req.body
    const {id} = req.userinfo
    const finduser = await model.findById(id)
    if(!finduser){
        res.status(400).json({
            sucess:false,
            message:"Unauthorized"
        })
    }

    const salt = await bcrypt.genSalt(10)
    const newHashPassword = await bcrypt.hash(password.password,salt)

    const changePassword = await model.findByIdAndUpdate(
        id,
        {password:newHashPassword}
    )

    if(!changePassword){
        res.status(400).json({
            sucess:false,
            message:"Password Not update"
        })
    }
    res.status(200).json({
        sucess:true,
        message:"Password Update Sucessfully"
    })

} 

const UserDetails = async (req,res)=>{
    try {
        const {id} = req.userinfo
        const userDetails = await model.findById({id})

        res.status(200).json(userDetails)
    } catch (error) {
        res.status(500).json({
            sucess:false,
            message:"Something went wrong"
        }) 
    }
}

module.exports= {
    Register,
    Login,
    updatePassword,
    UserDetails
}