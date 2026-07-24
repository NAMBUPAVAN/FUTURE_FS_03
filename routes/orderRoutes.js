const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");

// Place order
router.post("/", orderController.placeOrder);

// Get all orders
router.get("/", orderController.getOrders);

// Get order by ID
router.get("/:id", orderController.getOrder);

// Update order
router.put("/:id", orderController.updateOrder);

// Delete order
router.delete("/:id", orderController.deleteOrder);

module.exports = router;