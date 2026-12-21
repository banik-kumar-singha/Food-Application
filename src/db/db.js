import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectInstance = await mongoose.connect(`${process.env.MONGO_DB}`);
    console.log("DB Connected");
  } catch (error) {
    console.log("MONGODB connection FAILED ", error);
  }
};
export { connectDB };
