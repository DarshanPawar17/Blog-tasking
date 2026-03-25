import mongoose, { mongo } from "mongoose";

async function connectDB() {
  await mongoose.connect(
    "mongodb+srv://yt:5UWlQTduPOU7MZHy@backend-project.jiybpmf.mongodb.net/project-1",
  );

  console.log("db connected");
}

export default connectDB;
