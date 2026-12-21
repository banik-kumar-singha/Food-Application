import { User } from "../models/user.model.js";
import { FoodPartner } from "../models/foodPartner.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
// import { use, useReducer } from "react";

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
    process.env.JWT_SCRETE,
    {
      expiresIn: process.env.JWT_SCRETE_EXPIRY,
    }
  );

  // To store that Token we need another package that is cookie-parser
  res.cookie("token", token);

  res.status(201).json({
    message: "User register successfully",
    user: {
      _id: newUser._id,
      email: newUser.email,
      fullName: newUser.fullName,
    },
  });
};

const userLogin = async (req, res) => {
  //taking email,password from req.body
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "Ivalid email or password",
    });
  }

  // validate the password
  const isPasswordValid = await bcrypt.compare(password, user.password);

  // if not validate then isPasswordValid = false
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Ivalid Password",
    });
  }

  // generate token
  const token = jwt.sign(
    {
      _id: user._id,
    },
    process.env.JWT_SCRETE,
    {
      expiresIn: process.env.JWT_SCRETE_EXPIRY,
    }
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in Successfully",
    user: {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
    },
  });
};

const userLogOut = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({
    message: "User logged out Successfully",
  });
};

const foodPartnerRegister = async (req, res) => {
  const { name, email, password } = req.body;

  const isAccountExists = await FoodPartner.findOne({
    $or: [{ email }, { password }],
  });

  if (isAccountExists) {
    return res.status(400).json({
      message: "Account already exists",
    });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const foodPartner = await FoodPartner.create({
    name,
    email,
    password: passwordHash,
  });

  const token = jwt.sign(
    {
      _id: foodPartner._id,
    },
    process.env.JWT_SCRETE,
    {
      expiresIn: process.env.JWT_SCRETE_EXPIRY,
    }
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "Food partner register successfully",
    foodPartner: {
      _id: foodPartner._id,
      name: foodPartner.name,
      email: foodPartner.email,
    },
  });
};
const foodPartnerLogin = async (req, res) => {
  const { email, password } = req.body;

  const foodPartner = await FoodPartner.findOne({
    $or: [{ email }, { password }],
  });

  if (!foodPartner) {
    return res.status(400).json({
      message: "Ivalid email or password",
    });
  }

  const validatePassword = await bcrypt.compare(password, foodPartner.password);

  if (!validatePassword) {
    return res.status(400).json({
      message: "Ivalid Password",
    });
  }

  const token = jwt.sign(
    {
      _id: foodPartner._id,
    },
    process.env.JWT_SCRETE,
    {
      expiresIn: process.env.JWT_SCRETE_EXPIRY,
    }
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "Food Partner logged in Successfully",
    user: {
      _id: foodPartner._id,
      email: foodPartner.email,
    },
  });
};
const foodPartnerLogOut = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({
    message: "Food Partner logged out Successfully",
  });
};

export {
  userRegister,
  userLogin,
  userLogOut,
  foodPartnerRegister,
  foodPartnerLogin,
  foodPartnerLogOut,
};
