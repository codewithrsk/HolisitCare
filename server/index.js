import dotenv from "dotenv";
dotenv.config();
import express from "express";
import conectDB from "./src/config/db.config.js";
import cors from "cors";
import AuthRoute from "./src/routers/auth.route.js"

const app = express();
const allowedOrigins = (process.env.FE_URL || "http://localhost:5173")
  .split("||")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, !origin || allowedOrigins.includes(origin));
    },
    credentials: true,
  }),
);
app.use(express.json());

app.use("/auth",AuthRoute)

app.get("/",(req,res)=>{
    console.log("base url hit");
  res.status(200).json({ message: "Welcome to my Cravings Project" });

  
    
    
})
const PORT = process.env.PORT || 500;

app.listen(PORT, async () => {
  console.log("server is started ", PORT);
  conectDB();
});
