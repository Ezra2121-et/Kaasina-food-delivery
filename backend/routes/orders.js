const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { customerName, customerPhone, address, items, paymentMethod } = req.body;
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    const order = new Order({
      customerName,
      customerPhone,
      address,
      items,
      total,
      paymentMethod,
    });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get order by id (for tracking)
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
