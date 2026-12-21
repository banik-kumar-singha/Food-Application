import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userRegister = async (req, res) => {
  const { fullName, email, password } = req.body;

  const userExists = await User.findOne({
    $or: [{ password }, { email }],
  });

  if (userExists) {
    // console.error("The user is already exist with password or email");
    return res.status(400).json({
      message: "User already Exists",
    });
  }

  // Password Hashing
  const hashPassword = await bcrypt.hash(password, 10);

  // Creating new user
  const newUser = await User.create({
    fullName,
    email,
    password: hashPassword,
  });

  // To create Token we need a package that is jsonwebtoken
  // const VARIABLE_NAME = jwt.sign({USERS FEILDS},JWT SCRETE,{ expiresIn : VALUE})
  // const accessToken = jwt.sign(
  //   {
  //     _id: newUser._id,
  //     email: newUser.fullName,
  //     email: newUser.email,
  //     password: hashPassword,
  //   },
  //   process.env.ACCESS_TOKEN_SCRETE,
  //   {
  //     expiresIn: ACCESS_TOKEN_EXPIRY,
  //   }
  // );

  // const refreshToken = jwt.sign(
  //   { _id: newUser },
  //   process.env.REFRESH_TOKEN_SCRETE,
  //   { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
  // );

  const token = jwt.sign(
    {
      _id: newUser._id,
    },
    process.env.JWT_SCRETE
  );

  // To store that Token we need another package that is cookie-parser
  res.cookie("token", token);

  res.status(201).json({
    message : "User register successfully",
    user:{
      _id: newUser._id,
      email:newUser.email,
      fullName: newUser.fullName
    }
  })

};
