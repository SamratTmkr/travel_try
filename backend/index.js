const express = require('express')
require('dotenv').config()
require('./database/connection')

const cors = require('cors')
const morgan = require('morgan')
const categoryRoute = require("./routes/categoryRoute")
const productRoute = require('./routes/productRoute')
const userRoute = require('./routes/userRoute')
const orderRoute = require('./routes/orderRoute')
const app = express()
const port = process.env.PORT

//middleware
app.use(express.json())
app.use(cors())
app.use(morgan('dev'))
//routes
app.use(categoryRoute)
app.use(productRoute)
app.use(userRoute)
app.use(orderRoute)
app.use('/public/uploads',express.static('public/uploads'))

app.get('/',(request,response)=>{
    return response.send({message:"hello world"})
})
//for server run
app.listen(port,()=>{
    console.log(`App started successfully ${port}`)
})