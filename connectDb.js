require('dotenv').config()
const mongoose = require('mongoose')
const MONGO_URL = process.env.MONGO_URL

async function connectDb() {
    try {
        await mongoose.connect(`${MONGO_URL}/blogify`)
        console.log(`Database connected!!`);
    }catch (error){

        console.log(`Error :: connectDb.js :: while connecting databse : ${error} `);
    }
}

module.exports = connectDb