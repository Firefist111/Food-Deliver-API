const jwt = require('jsonwebtoken')

function generateToken(payload){
try {
  const token = jwt.sign(payload,process.env.JWT_SECRET_KEY)
  return token
} catch (error) {
  console.log('Error in generating token')
}
}

function jwtMiddleware(req,res,next){
  const Authorization = req.headers.authorization
  if(!Authorization || !Authorization.startsWith('Bearer')){
    return res.status(401).send('Invalid authorization header')
  }
  const token = Authorization.split(' ')[1]
  if(!token){
    return res.status(401).send('No token provided')
  }
  try {
    const response = jwt.verify(token,process.env.JWT_SECRET_KEY)
    req.userPayload = response
    next()
  } catch (error) {
    return res.status(401).send('Invalid token')
  }
}

module.exports = {generateToken,jwtMiddleware}
module.exports = {generateToken,jwtMiddleware}