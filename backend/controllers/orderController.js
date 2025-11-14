const OrderItemsModel = require('../models/OrderItemsModel')
const OrderModel = require('../models/OrderModel')

//place order 

exports.placeOrder = async (req, res) => {
  let orderItemsIds = await Promise.all(
            req.body.orderItems.map(async ORDERITEM => {
                let orderItem = await OrderItemsModel.create({
                    product: ORDERITEM.product,
                    quantity: ORDERITEM.quantity
                })
                if (!orderItem) {
                    throw new Error("Failed to create order item")
                }
                return orderItem._id
            })
        )

    let individualTotals = await Promise.all(
        orderItemsIds.map(async ORDERITEM => {
            let orderItem = await OrderItemsModel.findById(ORDERITEM).populate('product')
            return orderItem.product.product_price * orderItem.quantity
        })
    )
    let total = individualTotals.reduce((acc, cur) => acc + cur)
    
    let orderToPlace = await OrderModel.create({
        orderItems: orderItemsIds,
        total: total,
        user: req.body.user,
        street_address: req.body.street_address,
        alternate_street_address: req.body.alternate_street_address,
        city: req.body.city,
        postal_code: req.body.postal_code,
        state: req.body.state,
        country: req.body.country,
        phone: req.body.phone
    })
    if(!orderToPlace){
        return res.status(400).json({error:"Failed to place order"})
    }
    res.send(orderToPlace)
}

//get all orders

exports.getAllOrders = async (req,res)=>{
    let orders = await OrderModel.find()
    .populate("user")
    .populate({path:"orderItems", populate:{path:'product',populate:'category'}})
    if(!orders){
        return res.status(400).json({error:"Something went wrong"})
    }
    res.send(orders)
}

//get order details

exports.getOrderDetails = async (req,res)=>{
    let order = await OrderModel.findById(req.params.id).populate('user')
    .populate({path:"orderItems", populate:{path:'product',populate:'category'}})

    if(!order){
        return res.status(400).json({error:"Something went wrong"})
    }
res.send(order)
}

//get all orders by user
exports.getAllOrdersByUser = async (req,res)=>{
    let orders = await OrderModel.find({user:req.params.userId})
    .populate("user")
    .populate({path:"orderItems", populate:{path:'product',populate:'category'}})
    if(!orders){
        return res.status(400).json({error:"Something went wrong"})
    }
    res.send(orders)
}

//update order

exports.updateOrder = async (req,res)=>{
    let order = await OrderModel.findByIdAndUpdate(req.params.id,
    {
        status:req.body.status
    }
    
)
    if(!order){
        return res.status(400).json({error:"Something went wrong"})
    }
    res.send(order)
}


//delete order

exports.deleteOrder = (req,res) =>{
    OrderModel.findByIdAndDelete(req.params.id)
    .then(async order =>{
        if(!order){
            return res.status(400).json({error:"Order not found"})
        }
        await Promise.all(
            order.orderItems.map(orderItem=>{
                OrderItemsModel.findByIdAndDelete(orderItem)
                .then(deletedItem=>{
                    if(!deletedItem){
                        return res.status(400).json({error:"Failed to delete"})
                    }
                })
            })
        )
        res.send({message:"Order deleted successfully"})
    })
    .catch(error=>{
        return res.status(400).json({error:error.message})
    })
}