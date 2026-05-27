import mongoose from "mongoose";

export async function connectMongoose(){

  try{
    await mongoose.connect(process.env.MONGO_URI)
    if(mongoose.connection[0].readyState) return        

  }catch(error){
    console.log(error)
  }
}