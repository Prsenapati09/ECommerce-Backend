const jwt = require('jsonwebtoken')

const Auth = async (req,res,next)=>{
    const auth = req.headers['authorization']

    if (!auth){
        res.status(400).json({
            sucess:false,
            message:"Unauthorized User"
        })
    }

    const token = auth.split(' ')[1]

    if(!token){
        res.status(400).json({
            sucess:false,
            message:"Unauthorized user"
        })
    }
    const userinfo = await jwt.verify(token,process.env.JWT_SEC)

    req.userinfo = userinfo

    next()

}

module.exports = Auth