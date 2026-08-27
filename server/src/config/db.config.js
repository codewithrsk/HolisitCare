import mongoose from "mongoose";
const conectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.MONGO_DB_URI);
    console.log("DB conected succesfully");
    console.log("DB Host ", con.Connection.host);
    console.log("DB name ", con.Connection.name);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

export default conectDB;
