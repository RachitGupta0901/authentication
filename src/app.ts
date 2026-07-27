import express from "express";

const app = express();

app.use(express.json());

app.get("/",(req,res)=>res.json("Server is returining some data"));

app.listen(3000,()=>console.log("Server is running"));