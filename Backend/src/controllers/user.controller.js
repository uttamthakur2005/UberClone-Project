const { default: mongoose } = require('mongoose')
const userModel = require('../models/user.model')
const userService = require('../services/user.service')
const { validationResult } = require('express-validator')
const blacklistTokenModel = require('../models/blacklistToken.model')

async function userRegister(req, res, next) {

    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        })
    }

    const { fullname, email, password } = req.body

    const isUserAlreadyExists = await userModel.findOne({email})

    if(isUserAlreadyExists) {
        return res.status(401).json({
            message: 'User Already exists'
        })
    }


    const hashedPassword = await userModel.hashPassword(password)

    const user = await userService.createUser({
        firstName: fullname.firstName,
        lastName: fullname.lastName,
        email, 
        password: hashedPassword
    })

    const token = user.generateAuthToken()

    res.status(201).json({
        message: 'User registered successfully',
        user,
        token
    })

    
}

async function userLogin(req, res, next) {
    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        })
    }

    const { email, password } = req.body

    const user = await userModel.findOne({email}).select('+password')

   if(!user) {
    return res.status(401).json({
        message: 'Invalid email or password'
    })
   }

   const isMatchPassword = await user.comparePassword(password)

   if(!isMatchPassword) {
    return res.status(401).json({
        message: 'Invalid email or password'
    })
   }

   const token = user.generateAuthToken()

   res.cookie('token', token)

   res.status(200).json({
    message: 'User logged in Successfully',
    user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email
    },
    token
   })


}

async function getUserProfile(req, res, next) {
    res.status(200).json(req.user)
}

async function userLogout(req, res, next) {
    res.clearCookie('token')

    const token = req.cookies.token || req.headers.authentication.split(' ')[ 1 ]

    await blacklistTokenModel.create({token})


    res.status(200).json({
        message: 'User Logged out'
    })
}

module.exports = {
    userRegister,
    userLogin,
    getUserProfile,
    userLogout
}