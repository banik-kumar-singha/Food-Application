// Starting server
import "dotenv/config";
import app from "./src/app.js";
import dotenv from "dotenv";
import { connectDB } from "./src/db/db.js";

dotenv.config({
  path: "./.env",
});

connectDB();

app.listen(4000, () => {
  console.log("Server is running on 4000");
});
