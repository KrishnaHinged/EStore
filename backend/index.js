import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
const app = express()
dotenv.config()
const port = process.env.PORT || 3000
const mongoURI = process.env.MONGO_URI ;


try{
  mongoose.connect(mongoURI)
} catch(error){
  console.log(error)
}

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})