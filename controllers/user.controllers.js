const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const signup = async (req, res) => {
  try {
    let { name, password, email } = req.body;
    let photo = req.file?.filename || "profile.png";

    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      if (req.file) {
        fs.unlinkSync(path.join(__dirname, "../uploads", photo));
      }
      return res
        .status(400)
        .json({ status: "fail", message: "User Already Exists" });
    }

    // 3. Create new user
    const user = await User.create({ name, password, email, photo });

    // 4. Fix JWT sign (use user.email not existingUser)
    const token = JWT.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(201).json({
      status: "success",
      token,
      message: "User Created",
      data: { user },
    });
  } catch (error) {
    if (req.file) {
      fs.unlinkSync(path.join(__dirname, "../uploads", req.file.filename));
    }
    res.status(400).json({ status: "fail", message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(404)
        .json({ status: "fail", message: "Email or password is missing" });
    }

    const existingUser = await User.findOne({ email: email });

    if (!existingUser) {
      return res
        .status(404)
        .json({ status: "fail", message: "User Not Found" });
    }

    const matchedPassword = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!matchedPassword) {
      return res
        .status(404)
        .json({ status: "fail", message: "Wrong Password" });
    }
    existingUser.password = undefined;
    const token = JWT.sign(
      { id: existingUser._id, email: existingUser.email },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN,
      }
    );

    res
      .status(200)
      .json({ status: "success",token, data: { user: existingUser } });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

const protectRoutes = async (req, res, next) => {
  try {
    let token = req.headers.authorization;
    if (token && token.startsWith("Bearer")) {
      token = token.split(" ")[1];
    }
    if (!token) {
      return res.status(401).json({ status: "fail", message: "login failed" });
    }

    const decodedToken = JWT.verify(token, process.env.JWT_SECRET);

    req.userId = decodedToken.id;
    next();
  } catch (error) {
    return res.status(401).json({ status: "fail", message: error.message });
  }
};

module.exports = { signup, login, protectRoutes };
