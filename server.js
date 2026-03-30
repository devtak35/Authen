import dotenv from "dotenv";
dotenv.config();

import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import app from "./src/app.js";
import connectDB from "./src/config/database.js";

connectDB();
app.listen(3000,()=>{
    console.log("server is running on port on 3000");
})