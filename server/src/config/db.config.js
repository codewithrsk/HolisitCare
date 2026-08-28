import mongoose from "mongoose";

const conectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_DB_URI);
    console.log("DB conected succesfully");
    console.log("DB Host :", conn.connection.host);
    console.log("DB name :", conn.connection.name);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

export default conectDB;
