import mongoose from "mongoose";

export const dbConnection=()=>{
    mongoose.connect(process.env.MONGO_URI,{
        dbName:"Resturant",

    })
    .then(()=>{
        console.log("connected to database successfully");
    }).catch((err)=>{
        console.log(`some error occured ${err}`);
    });
};