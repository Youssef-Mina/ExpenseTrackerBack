const Income =require("../models/income.model");


const addIncome = async (req, res) => {
  try {
    const newIncome={...req.body}; //
    newIncome.userId=req.userId; //
    const income = await Income.create(newIncome);
    res
      .status(201)
      .json({
        status: "success",
        message: "Income Added Successfully",
        data: { income: income },
      });
  } catch (error) {
    res
      .status(400)
      .json({ status: "fail", message: error.message });
  }
};

const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findByIdAndDelete(req.params.id);
    res.status(200).json({
      status: "success",
      message: "Income Deleted Successfully",
      data: { income: income },
    });
  } catch (error) {
    res.status(400).json({ status: "fail", message: error.message });
  }
};

const updateIncome = async (req, res) => {
  try {
    const income = await Income.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return updated document
      runValidators: true, // validate against schema
    });
    if (!income) {
      return res.status(404).json({
        status: "fail",
        message: "Income not found",
      });
    }
    res.status(200).json({
      status: "success",
      message: "Income Updated Successfully",
      data: { income },
    });
  } catch (error) {
    res.status(400).json({ status: "ERROR", message: error.message });
  }
};

const getIncome=async(req,res)=>{
  try{
    const sortBy=req.query.sortBy || "date";
    const order=req.query.order ||"desc";

    const incomes=await Income.find({ userId:req.userId}).sort({
      [sortBy]: order === "desc"? -1 :1,
    });

    res.status(200).json({
      status:"success",
      length:incomes.length,
      data:{incomes},
    });
  }catch(error){
    res.status(404).json({status:"fail", message:error.message});
  }
};

const getIncomeById = async (req, res) => {
  try {
    const income = await Income.find(req.params.id);
    res
      .status(200)
      .json({
        status: "success",
        message: "Income Found",
        data: { income: income },
      });
  } catch (error) {
    res.status(404).json({ status: "fail", message: "Can't Find Income" });
  }
};


module.exports = {
  addIncome,
  deleteIncome,
  updateIncome,
  getIncome,
  getIncomeById,
};



// const getIncome = async (req, res) => {
//   try {
//       const sortBy = req.query.sortBy || "date";
//       const order = req.query.order==="desc"?-1:1;

   
//     const income = await Income.find().sort({[sortBy]:order});
//     res.status(200).json({
//       status: "success",
//       length: income.length,
//       data: { income: income },
//     });
//   } catch (error) {
//     res.status(404).json({ status: "fail", message: error.message });
//   }
// };

