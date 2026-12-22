const express = require('express')
const userController = require('../controllers/user.controller')
const { body } = require('express-validator')
const authMiddleware = require('../middlewares/auth.middleware')

const router = express.Router()


router.post('/register', [
    body('email').isEmail().withMessage('Invalid email'),
    body('fullname.firstName').isLength({ min: 3 }).withMessage('firstName must be at least 3 characters'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
],  userController.userRegister)


router.post('/login', [
    body('email').isEmail().withMessage('Invalid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], userController.userLogin)


router.get('/profile', authMiddleware.authUserMiddleware, userController.getUserProfile)

router.get('/logout', authMiddleware.authUserMiddleware, userController.userLogout)

module.exports = router