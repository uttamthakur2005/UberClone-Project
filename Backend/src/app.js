const express = require('express')
const cors = require('cors')
const userRoutes = require('./routes/user.routes')
const cookieParser = require('cookie-parser')
const captainRoutes = require('./routes/captain.routes')

const app = express()


app.use(cookieParser())
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({ extended: true }))


// Routers for USer
app.use('/users', userRoutes)

// Routers for captain
app.use('/captains', captainRoutes)

module.exports = app