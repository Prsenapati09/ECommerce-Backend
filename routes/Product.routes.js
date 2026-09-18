const express =  require('express')
const router = express.Router()

const productController = require('../controller/Product.controller')
const auth = require('../middleware/Auth.middleware')
const Admin = require('../middleware/Admin.middleware')
const imageMiddleware = require('../middleware/image.middleware')

router.post('/addproduct',auth,Admin,imageMiddleware.single('ProductImage'),productController.NewProducts)

router.get('/products',productController.Products)
router.get('/products/:id',productController.Findproduct)
router.get('/products/:category',auth,productController.ProductCategory)
router.put('/updateProduct',auth,Admin,productController.UpdateProduct)
router.delete('/delete/:id',auth,Admin,productController.deleteProduct)

module.exports = router