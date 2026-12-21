// Creating server
import express from "express";
import cookieParser from "cookie-parser";
// import { router } from "../src/routes/auth.router.js";
import * as authRouter from "../src/routes/auth.router.js";

const app = express();

app.use(cookieParser());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello world");
});

// app.use("/api/auth", router);
app.use("/api/auth", authRouter.router);

export default app;
