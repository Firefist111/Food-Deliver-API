const User = require('../models/userModel')
const { z } = require('zod')
const {generateToken,jwtMiddleware} = require('../config/jwt')


const registerSchema = z.object({
  userName : z.string(),
  email : z.email(),
  password : z.string(),
  address : z.array(z.string()).nonempty(),
  phone : z.number().int().refine((val)=>{
    return val.toString().length === 10
  },{
    message : "Phone number must be 10 digit"
  }),
  userType : z.enum(['client','admin','vendor','driver'])
})



async function registerController(req,res){
try {
  const data = req.body
  const response = registerSchema.safeParse(data)
  console.log(data)

  if(!response.success){
   return res.status(400).json({
  success: false,
  errors: response.error.format()
});

  }
  //checking user exists
  const user = await User.findOne({email : data.email})  
  console.log()
  if(user){
    return res.status(500).send('user already exists')
  }

  //generate tokens

  
  const newUser = new User(data)
  await newUser.save()
  const token = generateToken({id : newUser.id})
  res.status(200).json({token : token})


} catch (error) {
  res.status(500).send({
    success : false ,
    message : 'Error in reister API',
    error
  })
}
}

// login


async function loginController(req,res){
  try {
  const username   = req.body.userName
  const password   = req.body.password
  
  const user = await User.findOne({userName : username})

  if( !user || !(await user.comparePassword(password))){
    return res.status(404).send('USer not found')
  }
  
  const token = generateToken({id : user.id})
  res.status(200).json({token : token})

  } catch (error) {
    res.status(500).send(error)
  }
}


module.exports = {registerController,loginController}