const express = require("express");
const Food = require("../models/Food");
const router = express.Router();

// List foods
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.json(foods);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Create food
router.post("/", async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Update food
router.put("/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(food);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Delete food
router.delete("/:id", async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

module.exports = router;


