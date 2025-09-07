const express = require("express")
require('./config/database')
const app = express()
app.use(express.json())
const port = 2025
const studentRouter = require("./route/studentRouter")
app.use(studentRouter)

app.listen(port, ()=>{
  console.log(`server is running on port ${port}`);  
})