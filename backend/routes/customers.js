const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

// Aggregate customers from orders
router.get("/", async (req, res) => {
  try {
    const customers = await Order.aggregate([
      {
        $group: {
          _id: "$customerPhone",
          name: { $first: "$customerName" },
          address: { $first: "$address" },
          ordersCount: { $sum: 1 },
          lastOrderAt: { $max: "$createdAt" },
          totalSpent: { $sum: "$total" },
          items: { $push: "$items" },
        },
      },
      { $sort: { lastOrderAt: -1 } },
    ]);
    res.json(customers);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

module.exports = router;


