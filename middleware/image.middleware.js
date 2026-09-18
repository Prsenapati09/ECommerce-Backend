const multer = require('multer')
const path = require('path')


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'imageUpload/')
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname))
  }
})

const fileFilter = (req,file,cb)=>{
    try {
        if(file.mimetype.startsWith('image')){
            cb(null,true)
        }
    } catch (error) {
        cb(new Error('Not a image ! please upload a image'))
    }
}

module.exports = multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{
        fileSize: 5 *1024 * 1024
    }
})