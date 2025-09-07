const studentModel =  require("../models/studentModels")

exports.createStudent =  async (req,res)=>{

  try {
    const{studentName,Assignment,Punctuality}=req.body 

    const  studentExist  =  await studentModel.findOne({studentName})
    
    if(!studentExist){
      res.status(404).json({
        message:"already in the database,please update Assignment instead"
      })
    }

    const newstudent = await studentModel.create({
      studentName ,
      Assignment,
      Punctuality
    })
    return res.status(201).json({
      message:"student added sucessfully",
      data: newstudent
    })
    
  } catch (error) {
    res.status(500).json({
      message:"error.message"
    })
  }
}

exports.findstudent = async (req,res)=>{

  try {
    const {id} = req.params
    const student = await studentModel.findById(id)
    return res.status(200).json({
      message:"Get one student sucessfully",
      data:student
    })

  } catch (error) {
    res.status(500).json({
      message:"error.message"
    })
  }
}
exports.getAllstudent =  async(req,res)=>{
  try {
    const student  =  await studentModel.find()
    res.status(200).json({
      message:"get  all  student sucessfully",
      data:student
    })
  } catch (error) {
    res.status(500).json({
      message:"error.message"
    })
  }
}

exports.updateStudent =  async(req ,res)=>{

 try {
  const {id} = req.params
  const {studentName,Assignment,Punctuality} = req.body
  const student  = await studentModel.findById(id)
  if(!student){
    res.status(404).json({
      message:"student not found"
    })
  }
  const data = {
    studentName,
    Assignment,
    Punctuality
  }
  const updateNewstudent = await studentModel.findByIdAndUpdate(id,data,{new:true})
  res.status(200).json({
    message:"student updateted sucessfully",
    data:updateNewstudent
  })
 } catch (error) {
  res.status(500).json({
    message:"error.message"
  })
 }
}

exports.deleteStudent = async (req,res)=>{

  try {
    const{id} = req.params
    const deleteStudent = await studentModel.findByIdAndDelete(id)
    return res.status(200).json({
      message:"student updated sucessfully",
      data: deleteStudent
    })
    
  } catch (error) {
    res.status(500).json({
      message:"error.message"
    })
  }
}

