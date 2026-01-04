import mongoose from "mongoose";
//const MONGO_URL="mongodb://localhost:27017/expenseCrud";
const MONGO_URL="mongodb+srv://Divya_Naik:230828@cluster0.ytsppcm.mongodb.net/expenseCrud";


const connectDb= async()=>{
    try {
       await mongoose.connect(MONGO_URL); 
       console.log("Mongodb Connceted");
       
    } catch (error){
        console.log(error);
        
    }
    
};   
    export default connectDb;