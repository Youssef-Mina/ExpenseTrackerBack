const incomeControllers = require("../controllers/income.controllers");
const express = require("express");
const userControllers = require("../controllers/user.controllers");

const router = express.Router();

router
  .route("/")
  .post(userControllers.protectRoutes,incomeControllers.addIncome)
  .get(userControllers.protectRoutes,incomeControllers.getIncome);


router
  .route("/:id")
  .get(userControllers.protectRoutes,incomeControllers.getIncomeById)
  .delete(userControllers.protectRoutes,incomeControllers.deleteIncome)
  .patch(userControllers.protectRoutes,incomeControllers.updateIncome);

module.exports = router;
