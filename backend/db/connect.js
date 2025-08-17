const mongoose = require('mongoose')

const connectDB = (url)=>{ //THIS FUNCITON RETURNS A PROMISE
  return mongoose.connect(url)
}

module.exports = connectDB