import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose"
import jwt from "jsonwebtoken"; 
import dotenv from "dotenv";
import userRouter from "./Router/UserRouter.js";
import productRouter from "./Router/ProductRouter.js"
import cors from "cors"
import rentProductRouter from "./Router/RectProductRouter.js";
import OrderRouter from "./Router/OrderRouter.js";

dotenv.config();

const app=express();
app.use(cors()); //enable cors origin resource sharing
app.use(bodyParser.json({ limit: '20mb' }));

app.use((req,res,next)=>{
    
    let token=req.header  //midleware webtoken reading
    ("Authorization")
    
     if (token!=null){
        token=token.replace("Bearer ","") //"Bearer" Skip this word  
        jwt.verify(token,process.env.jwt_SECRET,
            (err,decoded)=>{                //get error or decoded value
                if(!err){
                    req.user=decoded;      //assign reqest user to decoded value  
                }
            }
        )
     }
     next() 
 
})  
  

const mongoURL=process.env.Mongo_URL;

mongoose.connect(mongoURL)
    .then(() => {
        console.log("MongoDB Connection is OK");
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
    });


app.use("/api/user",userRouter);
app.use("/api/product",productRouter);
app.use("/api/rent",rentProductRouter);
app.use("/api/order",OrderRouter);



app.listen(5000,()=>{
    console.log("Server port 5000 is running ")
    
});
