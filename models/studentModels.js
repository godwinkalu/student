const mongoose = require("mongoose")

const studentShema =  new mongoose.Schema({
   studentName:{
    type:String,
    required:true,
    unique:true,
   },
   Assignment:{
    type:String,
    required:true,
   },
   Punctuality:{
    type:String,
    required:true,
   },
},{timestamps:true})

const studentModel = mongoose.model("student",studentShema)

module.exports = studentModel