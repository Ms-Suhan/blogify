const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const { generateToken } = require('../utils/auth.util')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: "USER",
        enum: ["ADMIN", "USER"]
    }
}, { timestamps: true })

userSchema.pre("save", async function(next) {
    const user = this

    if(!user.isModified('password')) return next

    const saltRounds = 10

    const passwordHash = await bcrypt.hash(user.password, saltRounds)

    this.password = passwordHash

    next
})

userSchema.statics.matchPasswordAndGenerateToken = async function(email, password){
    const user = await User.findOne({email})

    if(!user) throw new Error("User not found")

    const match = await bcrypt.compare(password, user.password)

    if(!match) throw new Error('Incorrect Password')
    
    const token = generateToken(user)

    return token
}

const User = mongoose.model("user", userSchema)

module.exports = User