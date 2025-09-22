const recipeRouter = require('express').Router()
const recipeModel = require('../models/recipeModel')

// Get ALL

recipeRouter.get('/recipes', async (req,res)=>{
    try {
        const query = {}
        const {title, category, ingredients} = req.query
        if (title) {
            query.title = {$regex: title , $options: 'i'}
        }
        if (category) {
            query.category = {$regex: category, $options: 'i'}
            console.log(query.category);
        } 
        if (ingredients){
            query.ingredients = {$regex: ingredients, $options: 'i'}
            console.log(query.ingredients);
        }
        const recipes = await recipeModel.find(query)
        res.json(recipes)
    } catch (error) {
        res.json(error.message)
    }
})

// Get 1

recipeRouter.get('/recipes/:id', async (req,res)=>{
    try {
        const recipe = await recipeModel.findById(req.params.id)
        res.json(recipe)
    } catch (error) {
        res.json(error.message)
    }
})

//Creer 1 recipe

recipeRouter.post('/recipes', async (req,res)=>{
    try {
        const recipe = new recipeModel(req.body)
        await recipe.save()
        res.json({
            message: "Recette créée avec succes",
            data:recipe
        })
    } catch (error) {
        res.json(error.message)
    }
})

//Modifier 1 recette

recipeRouter.put('/recipes/:id', async (req,res)=>{
    try {
        await recipeModel.updateOne({_id: req.params.id}, req.body)
        const recipe = await recipeModel.findById(req.params.id)
        res.json(recipe)
    } catch (error) {
        res.json(error.message)
    }
})

// Delete 1 recipe

recipeRouter.delete('/recipes/:id', async (req,res)=>{
    try {
        await recipeModel.findByIdAndDelete(req.params.id)
        res.send("Recette supprimée")
    } catch (error) {
        res.json(error.message)
    }
})



module.exports = recipeRouter