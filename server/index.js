import dotenv from "dotenv";
dotenv.config()
import express from "express"


const app = express();

const PORT = process.env.PORT || 500;


app.listen(PORT,async()=>{console.log("server is started");
})