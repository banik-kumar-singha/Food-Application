import { FoodPartner } from "../models/foodPartner.model.js";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";

const authFoodPartnerMiddleware = async (req, res, next) => {
  // taking the token from cookies then verified that token

  const token =
    req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

  // const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "please register or log-in first",
    });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SCRETE);
    // console.log(`Decoded Token : ${decodedToken}`);

    const foodPartner = await FoodPartner.findById(decodedToken._id);

    req.foodPartner = foodPartner;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token!.....",
    });
  }
};

const authUserMiddleware = async (req, res, next) => {
  const token =
    req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({
      message: "please register or log-in first",
    });
  }
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SCRETE);
    // console.log(`Decoded Token : ${decodedToken}`);

    const user = await FoodPartner.findById(decodedToken._id);

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token!.....",
    });
  }
};

export { authFoodPartnerMiddleware, authUserMiddleware };
