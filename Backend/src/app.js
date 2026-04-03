import express from "express";
import multer from "multer";
import uploadFile from "./services/storage.service.js";
import postModel from "./model/post.model.js";
import cors from "cors";

const app = express();
app.use(cors());

export default app;

app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-post", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "image file is required" });
    }

    const result = await uploadFile(req.file.buffer);
 
    const post = await postModel.create({
      image: result.url,
      caption: req.body.caption ?? "",
    });

    return res.status(201).json({
      message: "post created",
      post,
    });
  } catch (error) {
    return res.status(500).json({
      message: "failed to create post",
      error: error.message,
    });
  }
});

app.get("/post" , async (req,res)=>{
  const posts = await postModel.find();

  return res.status(200).json({
    message: "successfully get all the post",
    posts
  })
})
