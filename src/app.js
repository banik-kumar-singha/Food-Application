// Creating server
import express from "express";
import cookieParser from "cookie-parser";
// import { router } from "../src/routes/auth.router.js";
import * as authRouter from "../src/routes/auth.router.js";
import * as foodRouter from "./routes/food.router.js"

const app = express();

app.use(cookieParser());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello world");
});


// APIs for Authentication
// app.use("/api/auth", router);
app.use("/api/auth", authRouter.router);

// APIs for Food
app.use("/api/food",foodRouter.router)



export default app;
