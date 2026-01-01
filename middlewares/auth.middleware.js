const { verifyToken } = require("../utils/auth.util")


 function checkUserAuth(){
    return (req, res, next) => {
        const token = req.cookies?.token

        if(!token) return next()

        const user = verifyToken(token)

        req.user = user

        next()
    }
}

module.exports = {
    checkUserAuth
}