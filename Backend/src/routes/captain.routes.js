const express = require("express")
const captainController = require('../controllers/captain.controller')
const { body } = require('express-validator')
const authMiddleware = require('../middlewares/auth.middleware')
const router = express.Router()


router.post('/register', [
    body('email').isEmail().withMessage('Invalid email'),
    body('fullname.firstName').isLength({ min: 3 }).withMessage('firstName must be at least 3 characters'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('vehicle.color').isLength({ min: 3 }).withMessage('color must be at least 3 characters'),
    body('vehicle.plate').isLength({ min: 3 }).withMessage('plate must be at least 3 characters'),
    body('vehicle.capacity').isInt({ min: 1 }).withMessage('capacity must be at least 1'),
    body('vehicle.vehicleType').isIn(['car', 'bike', 'auto']).withMessage('vehicleType must be one of car, bike, auto')
], captainController.captainRegister)

router.post('/login', [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], captainController.captainLogin)

router.get('/profile', authMiddleware.authCaptainMiddleware, captainController.getCaptainProfile)

router.get('/logout', captainController.captainLogout)


module.exports = router