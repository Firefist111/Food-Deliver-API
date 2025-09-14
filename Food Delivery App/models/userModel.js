const mongoose = require('mongoose')
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
  userName : {
    type : String,
    required : [true,"username is required"],
    unique : true
  },
  email : {
    type : String,
    required : [true,"email is required"],
    unique : true
  },
  password : {
    type : String,
    required : [true,"password is required"]
  },
  address : {
    type : Array,
    required : [true,"address is required"]
  },
  phone : {
    type : Number,
    required : [true,"phone number is required"]
  },
  userType : {
    type : String,
    default : 'client',
    enum : ['client','admin','vendor','driver'],
    required : [true,"user type is required"]
  },

},{timestamps : true}

)

userSchema.pre('save',async function(next){
  const user = this;

  if(!user.isModified('password')){
   next()
  }
try {
    //Generate  salt 
    const salt = await bcrypt.genSalt(10)
    // create hash
    const hashPassword = await bcrypt.hash(user.password,salt)
    // substitue
    user.password = hashPassword
    next()
} catch (error) {
    next(error)
}
})

userSchema.methods.comparePassword = async function(userPassword){
try {
  const password = this.password

  const response = await bcrypt.compare(userPassword,password)
  return response
} catch (error) {
  throw error
}
}

const User = mongoose.model('User',userSchema)

module.exports = User