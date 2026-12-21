// import { Router } from "express";

import express from "express";
import * as foodController from "../controllers/food.controller.js"
import * as authMiddleware from "../middleware/auth.middleware.js"

const router = express.Router();

router.post("/",authMiddleware.authFoodPartnerMiddleware,foodController.createFood)

export { router };
