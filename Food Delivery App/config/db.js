const mongoose = require('mongoose')

mongoose.connect(process.env.MONGO_URL)

const db = mongoose.connection

db.on('connected',()=>{
  console.log(' MongoDb connected to nodejs server')
})
db.on('disconnected',()=>{
  console.log(' MongoDb disconnected from nodejs server')
})
db.on('error',(err)=>{
  console.log('Error in db')
})

module.exports = db



