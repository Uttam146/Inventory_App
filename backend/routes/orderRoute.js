const express = require("express");
const router = express.Router();
const Order = require("../model/orderModel");

router.post("/add-order", async (req, res) => {
  try {
    const { customerName, customerAddress, productName, quantity, price } =
      req.body;

    const totalAmount = quantity * price;

    const order = new Order({
      customerName,
      customerAddress,
      productName,
      quantity,
      price,
      totalAmount,
    });

    await order.save();

    res.json({ message: "Order saved successfully", order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
