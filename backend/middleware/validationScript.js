const {check,validationResult} = require('express-validator')
//to add category
exports.categoryRules = [
    check('category_name',"Category name is required").notEmpty()
    .isLength({min:3}).withMessage("Category must be atleast 3 characters")
]

exports.validationMethod = (req,res,next)=>{
    let errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({error:errors.array()[0].msg})
    }
    next()
}

exports.categoryUpdateRules = [
    check('category_name').optional()
    .isLength({min:3}).withMessage("Category must be atleast 3 characters")
]

exports.productRules = [
    check('product_name','product_name is required').notEmpty()
        .isLength({min:3}).withMessage("Product name must be atleast 3 characters"),
    check('product_price',"Product price is required").notEmpty()
        .isNumeric().withMessage('price must be a number'),
    check('product_description',"product description is required")
        .isLength({min:20}).withMessage("Description must be atleast 20 characters"),
    check('count_in_stock',"Count in stock is required").notEmpty()
        .isNumeric().withMessage("Count must be a number"),
    check('category',"category is required").notEmpty()
        .isMongoId().withMessage('Category invalid')
]

exports.userRegisterRules = [
    check('username',"username is required").notEmpty()
        .isLength({min:3}).withMessage("Username must be 3 characters")
        .not().isIn(["USER"]).withMessage("Invalid username"),
    check('email',"Email is required").notEmpty()
        .isEmail().withMessage('email format incorrect'),
    check('password',"Password is required").notEmpty()
        .matches(/[a-z]/).withMessage("Password must contain at least lower case")
         .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
         .matches(/[0-9]/).withMessage('Password must contain at least one uppercase number')
         //limits to given special characters 
         // .matches(/[!@#$%^&*()_]/).withMessage('Password must contain at least one special character')
         //so we use (also includes number)
         .matches(/[^A-Za-z0-9]/).withMessage('Password must contain at least one special character')

         .isLength({min:8}).withMessage('Password must be atleast 8 characters')
         .isLength({max:30}).withMessage('Password must not exceed 30 characters')

]