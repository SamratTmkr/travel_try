const { register, verifyEmail, resendVerification, forgetpassword, resetpassword, signin, getUserInfo } = require('../controllers/userController')
const { userRegisterRules, validationMethod } = require('../middleware/validationScript')

const router = require('express').Router()

router.post('/register',userRegisterRules,validationMethod,register)
router.get('/verify/:token',verifyEmail)
router.post('/resendverification',resendVerification)
router.post('/forgetpassword',forgetpassword)
router.post('/resetpassword/:token',resetpassword)

router.post('/login',signin)
router.post('/getuserinfo',getUserInfo)
module.exports = router