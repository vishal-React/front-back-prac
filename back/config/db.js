import mongoose from "mongoose";

const mongoDb = async () => {
  await mongoose.connect(process.env.MONGO_DB_URL);
  console.log("Mongo DB connect Successfull");
};

export default mongoDb;
