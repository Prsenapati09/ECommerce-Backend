const clodinary = require('../config/cloudinary.config')

const uploadTocloudinary = async (filepath)=>{

    try {
        const result = await clodinary.uploader.upload(filepath)
    
        return {
            url :result.secure_url,
            // publicid :result.public_id
        }
        
    } catch (error) {
        console.log("Cloudinary Upload Error",error)
    }
}

module.exports = {
    uploadTocloudinary
}