import mongoose from "mongoose";



const MongoDBConnect = async () => {
  try {
    if(process.env.mongoURI === "null"){
        console.error("Bitch! MongoURI is null! fix the goddamn thing...");
    }
    const conn = await mongoose.connect(process.env.mongoURI!);
    console.log(`Bravo! MongoDB Connected: ${conn.connection.host}`);
  } catch (error : any) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

export default MongoDBConnect;