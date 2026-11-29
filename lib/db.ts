import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI as string;

const globalForMongoose = global as unknown as {
  mongooseConn?: typeof mongoose;
};

export const connectDB = async () => {
  if (!MONGO_URI) {
    throw new Error(".env dan MONGO_URI kelmadi");
  }

  if (!globalForMongoose.mongooseConn) {
    try {
      globalForMongoose.mongooseConn = await mongoose.connect(MONGO_URI);
    } catch (error) {
      globalForMongoose.mongooseConn = undefined;
      throw error;
    }
  }

  return globalForMongoose.mongooseConn;
};