import dotenv from "dotenv";
dotenv.config();
import express from "express";
import conectDB from "./src/config/db.config.js";

const app = express();

const PORT = process.env.PORT || 500;

app.listen(PORT, async () => {
  console.log("server is started ", PORT);
  conectDB();
});

