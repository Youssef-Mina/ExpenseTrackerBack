const mongoose = require("mongoose");

const expenseschema = new mongoose.Schema({
  category: {
    type: String,
    required: [true, "Category is Required"],
    enum: [
      "food",
      "bills",
      "entertainment",
      "transportation",
      "repairs",
      "medical",
      "rent",
      "education",
      "travel",
      "miscellaneous",
    ],
  },
  amount: { type: Number, required: [true, "Amount of Money is Required"] },
  comment: { type: String },
  date: { type: Date, required: [true, "Date is Required"] },
  userId:{type:mongoose.Schema.Types.ObjectId ,required:[true, "User Id is required"]}
});

const Expense = mongoose.model("Expense", expenseschema);

module.exports = Expense;
