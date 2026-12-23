import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import indexRouter from "./routes/index.routes.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello i am active",
  });
});

app.use("/api", indexRouter);

export default app;
