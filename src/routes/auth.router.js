import express from "express";

// import controller from controllers folder
// import { userRegister }  from "../controllers/auth.controller.js"
import * as authController from "../controllers/auth.controller.js";

const router = express.Router();

// User's APIs
router.post("/user/register", authController.userRegister);
router.post("/user/login", authController.userLogin);
router.get("/user/logout", authController.userLogOut);

// Food Partner's APIs
router.post("/foodpartner/register", authController.foodPartnerRegister);
router.post("/foodpartner/login", authController.foodPartnerLogin);
router.get("/foodpartner/logout", authController.foodPartnerLogOut);

export { router };
