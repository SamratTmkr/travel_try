const { addNewProduct, getAllProducts, getProductDetails, getAllProductsByCategory, updateProduct, deleteProduct, getFilteredproducts, getFilteredProducts, getRelatedProducts } = require('../controllers/productController')
const { isAdmin } = require('../middleware/authorization')

const upload = require('../middleware/fileUpload')
const { productRules, validationMethod } = require('../middleware/validationScript')
const router = require('express').Router()

router.post('/addproduct',upload.single('product_image'),isAdmin,productRules,validationMethod,addNewProduct)
router.get('/getallproducts',getAllProducts)
router.get('/getproductdetails/:id',getProductDetails)
router.get('/getproductsbycategory/:category',getAllProductsByCategory)
router.put('/updateproduct/:id',upload.single('product_image'),isAdmin,updateProduct)
router.delete('/deleteproduct/:id',isAdmin,deleteProduct)
router.post('/getfilteredproducts', getFilteredProducts)
router.get('/getrelatedproducts/:id', getRelatedProducts)
module.exports = router