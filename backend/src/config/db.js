import mongoose from "mongoose";

const connectToDb=async()=>{
    await mongoose.connect('mongodb://localhost:27017/urlShortner');
}    

export default connectToDb;