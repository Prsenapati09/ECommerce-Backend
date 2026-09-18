const express = require('express')
const router = express.Router()

const controller = require("../controller/image.controller")
const Auth = require('../middleware/Auth.middleware')
const ImageMiddleawre = require('../middleware/image.middleware')

router.post('/profile-picture',Auth,ImageMiddleawre.single('image'),
controller.Upload)


module.exports = router