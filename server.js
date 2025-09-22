const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const recipeRouter = require('./router/recipeRouter')

require("dotenv").config()

const app = express()

app.use(cors())

app.use(express.json())

app.use(recipeRouter)

app.listen(process.env.PORT, (err)=> {
    if (err) {
        console.log(err)
        
    }else{
        console.log("Vous etes connecté sur le port:" + process.env.PORT)
    }
})

mongoose.connect("mongodb://localhost:27017/recipesManager")