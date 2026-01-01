require('dotenv').config()
const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')
const connectDb = require('./connectDb')

const userRouter = require('./routes/user.route')

const { checkUserAuth } = require('./middlewares/auth.middleware')

const app = express()
const PORT = process.env.PORT || 3000


connectDb()

app.set('view engine', 'ejs')
app.set('views', path.resolve('./views') )

app.use(express.urlencoded({extended: false}))
app.use(express.json())
app.use(cookieParser())

app.use(checkUserAuth())

app.get('/', (req, res) => {
    const user = req.user
    res.render('home', {user})
})

app.use('/user', userRouter)

app.listen(PORT, () => {
    console.log(`Server running at port: ${PORT}`);
})
