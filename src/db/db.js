import mongoose, { mongo } from "mongoose";

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);

  console.log("db connected");
}

export default connectDB;
