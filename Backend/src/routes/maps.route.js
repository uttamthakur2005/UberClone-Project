const express = require('express')
const authMiddleware = require('../middlewares/auth.middleware')

 



const router = express.Router()


router.get('/get-coordinates', authMiddleware.authUserMiddleware, getCoordinates)



module.exports = router