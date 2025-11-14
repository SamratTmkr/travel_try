const TokenModel = require('../models/tokenModel')
const bcrypt = require('bcrypt')
const crypto = require('crypto')
const emailSender = require('../middleware/emailSender')
const userModel = require('../models/userModel')
const jwt = require('jsonwebtoken')
//register new user
exports.register = async (req,res)=>{
    const {username , email ,password} = req.body
    //check if username is available
// let user = await UserModel.findOne({username:req.body.username}) without using destructure
 let user = await userModel.findOne({username}) 
 if (user){
    return res.status(400).json({error:"username not available"})
 }

    //check if email is already registered
user = await userModel.findOne({email})
if (user){
    return res.status(400).json({error:"email already registered"})
}
    //encrypt password
const salt = await bcrypt.genSalt(10)
const hashedPassword = await bcrypt.hash(password,salt)
    //create user/register
user = await userModel.create({
    username,
    email,
    password:hashedPassword
})
if(!user){
    return res.status(400).json({error:"Something went wrong"})
}
    //generate verification token
let token = await TokenModel.create({
    user:user._id,
    token: crypto.randomBytes(24).toString('hex')
})
if(!token){
    return res.status(400).json({error:"something went wrong"})
}
    //send token in email
const URL = `http://localhost:5173/verify/${token.token}`
emailSender({
    from:'noreply@something.com',
    to:email,
    subject:"Verification Email",
    text: `compy paste the link in browser to verify your account ${URL}`,
    html: `<a href = ${URL}><button>Verify now </button></a>`
})
    //send messsage to user
    res.send({message:"Thank you for registering" , user})
}

//email verification

exports.verifyEmail = async (req,res)=>{
    //check if token is valid or not
    let token = await TokenModel.findOne({token : req.params.token})
    if(!token){
        return res.status(400).json({error:"Invalid token or token may have exired"})
    }
    //find user associated with token
let user = await  userModel.findById(token.user)
if(!user){
    return res.status(400).json({error:"user associated with the token not found"})
}
    //check if user is already verified
if (user.isVerified){
    return res.status(400).json({error:"user is already verified.Login to continue"})
}

//verify user and save
user.isVerified=true
user = await user.save()
if(!user){
    return res.status(400).json({error:"something went wrong"})
}
    //send message to user
    res.send({message:"email verified successfully"})
}

//resend verificaton
exports.resendVerification = async (req,res)=>{
    //check if email is registered or not
let user = await userModel.findOne({email:req.body.email})
if(!user){
    return res.status(400).json({error:"eMAIL NOT registered"})
}
    //check if email is already verified
if (user.isVerified){
    return res.status(400).json({error:"user is already verified"})
    
}
    //generate verification token
let token = await TokenModel.create({
    user:user._id,
    token: crypto.randomBytes(24).toString('hex')
})
if(!token){
    return res.status(400).json({error:"something went wrong"})
}
    //send token in email
    //here not destructured
const URL = `http://localhost:5173/verify/${token.token}`
emailSender({
    from:'noreply@something.com',
    to:req.body.email,
    subject:"Verification Email",
    text: `compy paste the link in browser to verify your account ${URL}`,
    html: `<a href = ${URL}><button>Verify now </button></a>`
})
    //send message to user
    res.send({message:"verificaition link has been sent to your mail"})
}

//forget password

exports.forgetpassword = async (req,res)=>{
    //check if email is registered or not
let user = await userModel.findOne({email:req.body.email})
if(!user){
    return res.status(400).json({error:"eMAIL NOT registered"})
}

    //generate passwod reset  token
let token = await TokenModel.create({
    user:user._id,
    token: crypto.randomBytes(24).toString('hex')
})
if(!token){
    return res.status(400).json({error:"something went wrong"})
}
    //send token in email
    //here not destructured
const URL = `http://localhost:5173/resetpassword/${token.token}`
emailSender({
    from:'noreply@something.com',
    to:req.body.email,
    subject:"Passsword reset Email",
    text: `compy paste the link in browser to reset your password ${URL}`,
    html: `<a href = ${URL}><button>reset password</button></a>`
})
    //send message to user
    res.send({message:"Password link has been sent to your mail"})
}

//reset password
exports.resetpassword = async (req,res)=>{
    //check if token is valid or not
    let token = await TokenModel.findOne({token : req.params.token})
    if(!token){
        return res.status(400).json({error:"Invalid token or token may have exired"})
    }
    //find user associated with token
let user = await  userModel.findById(token.user)
if(!user){
    return res.status(400).json({error:"user associated with the token not found"})
}


//verify user and save
let salt = await bcrypt.genSalt(10)
let hashedPassword = await bcrypt.hash(req.body.password,salt)

user.password= hashedPassword


user = await user.save()
if(!user){
    return res.status(400).json({error:"something went wrong"})
}
    //send message to user
    res.send({message:"Reset password successfully"})
}

//login

exports.signin = async(req,res)=>{

    //check if email is registered or not

    let user = await userModel.findOne({email:req.body.email})
    if(!user){
        return res.status(400).json({error:'email not registered'})
    }
    //check if password matches or not
    let passwordMatch = await bcrypt.compare(req.body.password,user.password)
    if(!passwordMatch){
        return res.status(400).json({error:"Email and Password do not match"})
    }
    //check if verified or not
    if(!user.isVerified){
        return res.status(400).json({error:'email not verified'})
    }
    //generate login token - jwt
let token = jwt.sign({
    _id:user._id,
    email:user.email,
    role:user.role,
    username:user.username
},process.env.JWT_SECRET)
if(!token){
    return res.status(400).json({error:'something went wrong'})
}
    //send login token to frontend
res.send({token:token})
}

//params bata garyo bhane secure hudaina so body bata  garne
exports.getUserInfo = async (req,res)=>{
    let {token} = req.body
    let user = jwt.verify(token,process.env.JWT_SECRET)
    if(!user){
        return res.status(400).json({error:"Something went wrong"})
    }
    res.send(user)
}