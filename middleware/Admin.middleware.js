const adminMiddleware = (req,res,next)=>{
    try {
        const {role} = req.userinfo
        if(!role){
            return res.status(404).json({
                sucess:false,
                message:"User Not found or Unauthorized user !"
            })
        }
        if(role == admin){
            return res.status(200).json({
                sucess:true,
                messgae:"Authorized user"
            })
        }

        return res.status(400).json({
            sucess:false,
            message:"Unauthorized Acess"
        })

        next()
    } catch (error) {
        return res.status(500).json({
            sucess:false,
            message:"Some thing went wrong !"
        })
    }
}

module.exports = adminMiddleware