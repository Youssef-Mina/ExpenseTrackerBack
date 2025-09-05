const expenseControllers = require("../controllers/expense.controllers");
const express = require("express");
const userControllers = require("../controllers/user.controllers");
const multer = require("multer");
const router = express.Router();
const upload=multer()
router
  .route("/")
  .post(userControllers.protectRoutes,upload.none(), expenseControllers.addExpense)
  .get(userControllers.protectRoutes,expenseControllers.getExpense);
  
router
  .route("/:id")
  .get(userControllers.protectRoutes,expenseControllers.getExpenseById)
  .delete(userControllers.protectRoutes,expenseControllers.deleteExpense)
  .patch(userControllers.protectRoutes,expenseControllers.updateExpense);

module.exports = router;
