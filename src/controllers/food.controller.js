import { Food } from "../models/food.model.js";
import * as storageService from "../services/storage.servise.js";
import { v4 as uuid } from "uuid";

const createFood = async (req, res) => {
  console.log(req.foodPartner);
  console.log(req.body);
  console.log(req.file);

  //   const buffer = req.file.buffer;
  //   const fileName = `${uuid()}-${req.file.originalname}`;
  //   //   const fileUploadResult = await storageService.uploadFile(buffer, uuid);
  //   const fileUploadResult = await storageService.uploadFile(buffer, fileName);
  //   console.log(fileUploadResult);
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Video file is required" });
    }

    // Upload file on Imagekit
    const fileUpload = await storageService.uploadFile(
      req.file.buffer,
      `${uuid()}-${req.file.originalname}`
    );

    // console.log(fileUpload);

    const foodItem = await Food.create({
      name: req.body.name,
      description: req.body.description,
      video: fileUpload.url,
      foodPartner: req.foodPartner._id,
    });

    // 201 => when we create a new item
    res.status(201).json({
      message: "Food item created",
      videoUrl: fileUpload,
      food: foodItem, 
    });
  } catch (error) {
    console.error("createFood error:", error);
    res.status(500).json({
      message: "Upload failed",
      error: error.message,
    });
  }

  //   res.send("food item created");
};

const getFoodItems = async (req,res)=>{
  const foodItems = await Food.find()
  res.status(201).json({
    message:"Food items fetched successfully",
    foodItems
  })
}

export { createFood,getFoodItems };
