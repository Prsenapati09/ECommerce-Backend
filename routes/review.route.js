const express = require('express')
const route = express.Router()

const controller = require('../controller/review.controller')
const auth = require('../middleware/Auth.middleware')

route.post('/addReview/:productid',auth,controller.Addreview)
route.get('/Reviewes/:id',auth,controller.allReviews)

module.exports = route


