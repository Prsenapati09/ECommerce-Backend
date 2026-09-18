require('dotenv').config()
const express = require("express")
const cors = require("cors")
const database =require("./config/db.js")
const ratelimit = require("./middleware/Ratelimiter.middleware.js")

const app = express()
app.use(express.json()) 
app.use(cors())

app.use(rateLimiter)

app.get('/',(req,res)=>{
    res.send("Welcome to backend")
})

// import routes and use 
const Authroute = require('./routes/Auth.routes.js')
const products = require('./routes/Product.routes.js')
const cart = require('./routes/cart.route.js')
const review =  require('./routes/review.route.js')
const rateLimiter = require('./middleware/Ratelimiter.middleware.js')

app.use('/Api/Auth',Authroute)
app.use('/Api/product',products)
app.use('/Api/cart',cart) 
app.use('/Api/review',review)

const PORT = process.env.PORT
app.listen(PORT,()=>{
    database()
    console.log("server is started")
})
