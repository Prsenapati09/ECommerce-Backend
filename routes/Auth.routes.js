const express = require('express')
const router = express.Router()
const controller = require('../controller/Auth.controller')
const AuthMiddleware = require('../middleware/Auth.middleware')

router.post('/register',controller.Register)
router.post('/Login',controller.Login)
router.put('/forgotPassword',AuthMiddleware,controller.updatePassword)

module.exports = router
