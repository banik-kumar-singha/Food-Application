// import { Router } from "express";

import express from "express";
import * as foodController from "../controllers/food.controller.js"
import * as authMiddleware from "../middleware/auth.middleware.js"
import multer from "multer"
import { upload } from "../middleware/multer.middleware.js";

// const upload = multer({
//     storage:multer.memoryStorage()
// })

const router = express.Router();

router.post("/",authMiddleware.authFoodPartnerMiddleware,upload.single("video"),foodController.createFood)
router.get("/",authMiddleware.authUserMiddleware,foodController.getFoodItems)

export { router };
