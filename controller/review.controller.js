const reviewModel = require('../model/review.model')

const Addreview = async (req,res)=>{
    try {
        const productid = req.params.productid
        const {comment} = req.body
        const userid = req.userinfo.id
    
        const isPresent = await reviewModel.findOne({productid:productid})
        if(!isPresent){
            const newReview = await reviewModel.create({productid,reviews:{
                userid:userid,
                comment:comment
            }
        })
        }
    
        return res.status(200).json({
            sucess:true,
            message:'Review add sucessfully'
        })
    } catch (error) {
        return res.status(500).json({
            sucess:false,
            message:`Something went worng ! ${error}`
        })
    }

}


const allReviews = async (req,res)=>{
    try {
        const productid = req.params.id
        const Reviews = await reviewModel.findOne({productid:productid})
        if(!Reviews){
            return res.status(404).json({
                sucess:false,
                mesage:"Review Not found"
            })
        }

        return res.status(200).json({
            sucess:true,
            message:"Reviewes found sucessfully",
            Reviews:Reviews
        })

    } catch (error) {
        return res.status(500).json({
            sucess:false,
            message:`Something went worng !${error}`,
        })
    }
}


module.exports = {
    Addreview,
    allReviews
}
