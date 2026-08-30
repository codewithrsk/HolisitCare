import dotenv from "dotenv";
dotenv.config();
import express from "express";
import conectDB from "./src/config/db.config.js";
import cors from "cors";

const app = express();

app.use(cors({ origin: process.env.FE_URL, credentials: true }));
app.use(express.json());

app.get("/",(req,res)=>{
    console.log("base url hit");
  res.status(200).json({ message: "Welcome to my Cravings Project" });

  
    
    
})
const PORT = process.env.PORT || 500;

app.listen(PORT, async () => {
  console.log("server is started ", PORT);
  conectDB();
});
