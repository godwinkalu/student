const mongoose = require("mongoose")
require("dotenv").config()

const DB =  process.env.MONGODB_URI

mongoose.connect(DB)
.then(()=>{
  console.log(`Data connted sucessfully`)
})
.catch((e)=>{
  console.log(`Error conneting  to database `, e.message);
})