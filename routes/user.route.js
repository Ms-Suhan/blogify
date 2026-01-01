const express = require('express')
const User = require('../models/user.model')

const router = express.Router()

router.get('/signin', (req, res) => {
    res.render('signin')
})

router.get('/signup', (req, res) => {
    res.render('signup')
})

router.post('/signin', async (req, res) => {
    const {email, password} = req.body

    try{
        const token = await User.matchPasswordAndGenerateToken(email, password)
        res.cookie("token", token)
        return res.redirect('/')
    }catch (error) {
        return res.render('signin', {error, user})
    }

})

router.post('/signup', async (req, res) => {
    const {fullName, email, password} = req.body

    const user = await User.create({
        email,
        fullName,
        password
    })

    res.redirect('signin')
})

router.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.redirect('/')
})

module.exports = router