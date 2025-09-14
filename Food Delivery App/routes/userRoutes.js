const express = require('express')
const router = express.Router()
const {getUserController} = require('../controllers/userController')
const {jwtMiddleware} = require('../config/jwt')



router.get('/profile',jwtMiddleware,getUserController)

module.exports = router