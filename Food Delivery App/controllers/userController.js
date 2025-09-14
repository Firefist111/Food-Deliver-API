const User = require('../models/userModel')
const { z } = require('zod')
const {generateToken,jwtMiddleware} = require('../config/jwt.js')
// get user info 

const getUserController = async (req,res)=>{

try {

  const userId = req.userPayload.id
  
  const user = await User.findById(userId)
  if(!user){
    return res.status(404).send('user not found')
  }
  res.status(200).send(user)
} catch (error) {
  res.status(500).json({message : "Error in GET API",success : false})
}                                                                    
}

module.exports =  {getUserController}