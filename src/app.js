import express from "express";
import multer from "multer";

const app = express();

export default app;

app.use(express.json());

const upload = multer({storage: multer.memoryStorage()}); 

app.post('/create-post' , async (req,res)=>{
  console.log(req.body);
})