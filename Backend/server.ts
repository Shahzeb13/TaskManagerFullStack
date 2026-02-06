import dotenv from "dotenv";
dotenv.config();
import express, { urlencoded } from "express";
import {Request , Response }from "express";
import taskRoutes from "./routes/taskRoutes"
import cors from "cors";
const app  = express();
import MongoDBConnect from "./database/db"
const port = 5000;

app.use(express.json())// to populate req.body object 
app.use(urlencoded({extended:true}))// for html forms

app.use(cors({
  origin: "http://localhost:5173", // React app origin
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
MongoDBConnect();

app.use("/api/tasks" , taskRoutes);
app.listen(port , () => {
    console.log(`Server is Listening on Port : http://localhost:${port}` )
})


app.get("/", (req:Request , res :Response) => {
    return res.send("Hello from server");
})
