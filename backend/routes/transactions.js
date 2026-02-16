const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Transaction = require("../models/Transaction");

// Add transaction
router.post("/", auth, async (req, res) => {
  const { title, amount, category, date, notes } = req.body;

  const newTx = new Transaction({
    userId: req.user.id,
    title,
    amount,
    category,
    date,
    notes
  });

  const saved = await newTx.save();
  res.json(saved);
});

// Get all transactions of user
router.get("/", auth, async (req, res) => {
  const txs = await Transaction.find({ userId: req.user.id }).sort({ date: -1 });
  res.json(txs);
});

// Delete transaction
router.delete("/:id", auth, async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json({ msg: "Transaction deleted" });
});

// Update transaction
router.put("/:id", auth, async (req, res) => {
  const updated = await Transaction.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;
