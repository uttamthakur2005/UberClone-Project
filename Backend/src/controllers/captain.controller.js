const blacklistTokenModel = require('../models/blacklistToken.model')
const captainModel = require('../models/captain.model')
const captainService = require('../services/captain.service')
const { validationResult } = require('express-validator')

async function captainRegister(req, res, next) {
    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        })
    }

    const { fullname, email, password, vehicle } = req.body

    const isCaptainExists = await captainModel.findOne({email})

    if(isCaptainExists) {
        return res.status(401).json({
            message: 'Captain Already exists'
        })
    }

    const hashedPassword = await captainModel.hashPassword(password)

    const captain = await captainService.createCaptain({
        firstName: fullname.firstName,
        lastName: fullname.lastName,
        email,
        password: hashedPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType
    })

    const token = captain.generateAuthToken()

    res.status(200).json({
        token,
        captain
    })

}

async function captainLogin(req, res, next) {
    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        })
    }

    const { email, password } = req.body

    const captain = await captainModel.findOne({email}).select('+password')

    if(!captain) {
        return res.status(401).json({
            message: 'Invalid Email or password'
        })
    }

    const isMatch = await captain.comparePassword(password)

    if(!isMatch) {
        return res.status(401).json({
            message: "Invalid email or password"
        })
    }

    const token = captain.generateAuthToken()

    res.cookie('token', token)

    res.status(200).json({
        message: "Logged in Successfully",
        captain,
        token
    })
}

async function getCaptainProfile(req, res, next) {
    const captain = req.captain

    if(!captain) {
        return res.status(404).json({
            message: 'Captain not found'
        })
    }

    res.status(200).json({
        captain
    })
}

async function captainLogout(req, res, next) {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]

    if(!token) {
        return res.status(400).json({
            message: 'Token not found'
        })
    }

    await blacklistTokenModel.create({ token })

    res.clearCookie('token')

    res.status(200).json({
        message: "Logout Successfully"
    })
}
module.exports = {
    captainRegister,
    captainLogin,
    getCaptainProfile,
    captainLogout

}
