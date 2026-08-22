const Income = require("../models/Income");
const createNotification = require("../utils/createNotification");

// ======================================
// Add Income
// ======================================

const addIncome = async (req, res) => {
  try {
    const {
      title,
      amount,
      source,
      date,
      note,
    } = req.body;

    const income = await Income.create({
      user: req.user._id,
      title,
      amount,
      source,
      date,
      note,
    });

    // Create Notification
    await createNotification({
      user: req.user._id,
      title: "Income Added",
      message: `₹${amount} received from ${source}`,
      type: "income",
    });

    res.status(201).json(income);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// Get All Income
// ======================================

const getIncome = async (req, res) => {
  try {
    const income = await Income.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json(income);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// Update Income
// ======================================

const updateIncome = async (req, res) => {
  try {
    const income = await Income.findById(
      req.params.id
    );

    if (!income) {
      return res.status(404).json({
        message: "Income not found",
      });
    }

    if (
      income.user.toString() !==
      req.user._id.toString()
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const updatedIncome =
      await Income.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.json(updatedIncome);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================
// Delete Income
// ======================================

const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(
      req.params.id
    );

    if (!income) {
      return res.status(404).json({
        message: "Income not found",
      });
    }

    if (
      income.user.toString() !==
      req.user._id.toString()
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    await income.deleteOne();

    // Create Notification
    await createNotification({
      user: req.user._id,
      title: "Income Deleted",
      message: `${income.title} was removed`,
      type: "income",
    });

    res.json({
      message: "Income deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addIncome,
  getIncome,
  updateIncome,
  deleteIncome,
};