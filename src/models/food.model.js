import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
    },
    video: {
      type: String,
      require: true,
    },
    description: {
      type: String,
    },
    foodpartner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FoodPartner",
    },
  },
  { timestamps: true }
);

export const Food = mongoose.model("Food", foodSchema);
