const Order = require("../models/Order");

// Place Order
exports.placeOrder = async (req, res) => {

    try {

        const order = new Order(req.body);

        await order.save();

        res.status(201).json({
            message: "Order Placed Successfully",
            order
        });

    } catch (err) {

        res.status(400).json({
            message: err.message
        });

    }

};

// Get All Orders
exports.getOrders = async (req, res) => {

    try {

        const orders = await Order.find();

        res.json(orders);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Get Order By ID
exports.getOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({
                message: "Order Not Found"
            });

        }

        res.json(order);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Update Order Status
exports.updateOrder = async (req, res) => {

    try {

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Order Updated",
            order
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// Delete Order
exports.deleteOrder = async (req, res) => {

    try {

        await Order.findByIdAndDelete(req.params.id);

        res.json({
            message: "Order Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};