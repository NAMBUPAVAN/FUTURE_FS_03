const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    customerName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    mobile:{
        type:String,
        required:true
    },

    address:{
        type:String,
        required:true
    },

    products:[
        {
            productName:String,
            quantity:Number,
            price:Number
        }
    ],

    totalAmount:{
        type:Number,
        required:true
    },

    paymentMethod:{
        type:String,
        default:"Cash on Delivery"
    },

    orderStatus:{
        type:String,
        default:"Pending"
    },

    orderedAt:{
        type:Date,
        default:Date.now
    }

});

module.exports = mongoose.model("Order",orderSchema);