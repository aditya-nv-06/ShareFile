import mongoose from "mongoose";

const connectDb = async (url)=>{
    try{
     const initDb = await mongoose.connect(url);
      
    }catch(err){
        console.log(err);
    }
}

export {
    connectDb
}