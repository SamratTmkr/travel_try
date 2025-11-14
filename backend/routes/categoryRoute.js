const { addCategory, getAllCategories, getCategoryDetails, updateCategory, deleteCategory } = require('../controllers/categoryController')
const { isLoggedIn, isAdmin } = require('../middleware/authorization')
const { categoryRules, validationMethod, categoryUpdateRules } = require('../middleware/validationScript')

const router = require('express').Router()

router.post('/addcategory',isAdmin,categoryRules,validationMethod,addCategory)
router.get('/getallcategories',getAllCategories)
router.get('/getcategorydetail/:id',getCategoryDetails)
router.get('/getcategorydetail',getCategoryDetails)
router.put('/updatecategory/:id',isAdmin,categoryUpdateRules,validationMethod,updateCategory)
router.delete('/deletecategory/:id',isAdmin,deleteCategory)
module.exports = router