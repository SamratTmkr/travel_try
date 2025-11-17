const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email :{
        type:String,
        required: true,
        unique: true
    },
    password:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        default:''
    },
    address:{
        type:String,
        default:''
    },
    avatar:{
        type:String,
        default:''
    },
    coverPhoto:{
        type:String,
        default:''
    },
    role:{
        type: Number,
        required:true,
        default:0
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    verificationCode:{
        type:String,
        default:null
    },
    verificationCodeExpires:{
        type:Date,
        default:null
    }
},{timestamps:true})

module.exports = mongoose.model("User",userSchema)