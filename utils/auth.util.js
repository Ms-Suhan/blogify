const jwt = require('jsonwebtoken')
const secret = '213!@@suhan'

function generateToken(user) {
    const payload = {
        id: user._id,
        name: user.fullName,
        email: user.email,
        role: user.role
    }

    return jwt.sign(payload, secret)
}

function verifyToken(token){
    if(!token) return null

    return jwt.verify(token, secret)
}

module.exports = {
    generateToken,
    verifyToken
}