const Expense = require("../models/expense.model");

const addExpense = async (req, res) => {
  try {
    const newExpense = { ...req.body }; //
    newExpense.userId = req.userId; //
    const expense = await Expense.create(newExpense);
    res.status(201).json({
      status: "success",
      message: "Expense Added Successfully",
      data: { expense: expense },
    });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    res.status(200).json({
      status: "success",
      message: "Expense Deleted Successfully",
      data: { expense: expense },
    });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
};

const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return updated document
      runValidators: true, // validate against schema
    });
    if (!expense) {
      return res.status(404).json({
        status: "fail",
        message: "Expense not found",
      });
    }
    res.status(200).json({
      status: "success",
      message: "Expense Updated Successfully",
      data: { expense },
    });
  } catch (error) {
    res.status(400).json({ status: "ERROR", message: error.message });
  }
};

const getExpense = async (req, res) => {
  try {
    const sortBy = req.query.sortBy || "date";
    const order = req.query.order || "desc";

   
    const expenses = await Expense.find({ userId: req.userId }).sort({
      [sortBy]: order === "desc" ? -1 : 1,
    });

    res.status(200).json({
      status: "success",
      length: expenses.length,
      data: { expenses },
    });
  } catch (error) {
    res.status(404).json({ status: "fail", message: error.message });
  }
};



const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.find(req.params.id);
    res.status(200).json({
      status: "success",
      message: "Expense Found",
      data: { expense: expense },
    });
  } catch (error) {
    res.status(404).json({ status: "fail", message: "Can't Find Expense" });
  }
};

module.exports = {
  addExpense,
  deleteExpense,
  updateExpense,
  getExpense,
  getExpenseById,
};



// const getExpense = async (req, res) => {
//   try {
//       const sortBy = req.query.sortBy || "date";
//       const order = req.query.order==="desc"?-1:1;

//     const expense = await Expense.find(req.userId).sort({[sortBy]:order});
//     res.status(200).json({
//       status: "success",
//       length: expense.length,
//       data: { expense:expense },
//     });
//   } catch (error) {
//     res.status(404).json({ status: "fail", message: error.message });
//   }
// };