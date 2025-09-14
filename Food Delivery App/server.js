const express = require('express')
require('dotenv').config()
const db = require('./config/db')
const app = express()


app.use(express.json())

app.get('/',(req,res)=>{
  res.status(200).send('Welcome to Food delivery app')
})

const userRoutes = require('./routes/userRoutes')
app.use('/user',userRoutes)

const authRoutes = require('./routes/authRoute')
app.use('/auth',authRoutes)

app.use((err,req,res,next)=>{
  return res.status(500).json({
    error : "Internal server error"
  })
})


PORT = process.env.PORT || 8080
app.listen(PORT)

