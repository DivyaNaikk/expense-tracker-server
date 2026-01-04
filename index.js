import express from "express";
import conncetDb from "./db.js";
import expenseRoute from "./routes/expenseRoutes.js";
import cors from "cors";
const app=express();
app.use(express.json());
app.use(cors())
conncetDb();
app.use("/api/expense",expenseRoute);
const PORT=5000;
app.listen(PORT,()=>{
    console.log("Server is Listening on PORT " + PORT);  
});