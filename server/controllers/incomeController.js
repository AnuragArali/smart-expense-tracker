const Income = require("../models/Income");
const createNotification = require("../utils/createNotification");
const { isValidObjectId } = require("../utils/helpers");

// Add Income
const addIncome = async (req, res) => {
  try {
    const { title, amount, source, date, note } = req.body;

    if (!title?.trim() || amount === undefined || amount === "" || !source) {
      return res.status(400).json({
        message: "Title, amount, and source are required",
      });
    }

    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount < 0) {
      return res.status(400).json({
        message: "Amount must be a non-negative number",
      });
    }

    const income = await Income.create({
      user: req.user._id,
      title: title.trim(),
      amount: numericAmount,
      source,
      date: date || undefined,
      note: note ? String(note).trim() : "",
    });

    await createNotification({
      user: req.user._id,
      title: "Income Added",
      message: `₹${numericAmount} received from ${source}`,
      type: "income",
    });

    res.status(201).json(income);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

// Get All Income
const getIncome = async (req, res) => {
  try {
    const income = await Income.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(income);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Income
const updateIncome = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid income ID" });
    }

    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({ message: "Income not found" });
    }

    if (income.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const allowedUpdates = {};
    for (const field of ["title", "amount", "source", "date", "note"]) {
      if (req.body[field] !== undefined) {
        allowedUpdates[field] = req.body[field];
      }
    }

    const updatedIncome = await Income.findByIdAndUpdate(
      req.params.id,
      allowedUpdates,
      {
        new: true,
        runValidators: true,
      }
    );

    res.json(updatedIncome);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message });
  }
};

// Delete Income
const deleteIncome = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid income ID" });
    }

    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({ message: "Income not found" });
    }

    if (income.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const incomeTitle = income.title;
    await income.deleteOne();

    await createNotification({
      user: req.user._id,
      title: "Income Deleted",
      message: `${incomeTitle} was removed`,
      type: "income",
    });

    res.json({
      message: "Income deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addIncome,
  getIncome,
  updateIncome,
  deleteIncome,
};
