const { createStudent, findstudent, getAllstudent, updateStudent, deleteStudent } = require("../controller/studentController")

const router= require("express").Router()

router.post("/post",createStudent)
router.get("/post/:id",findstudent)
router.get("/getall",getAllstudent)
router.put("/put/:id",updateStudent)
router.delete("/delete/:id", deleteStudent)


module.exports=router