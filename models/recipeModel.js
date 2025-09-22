const mongoose = require('mongoose')

const recipeSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, "Le titre est requis"],
        match: /^[A-Za-zÀ-ÿ0-9\s'-]{2,100}$/
    },
    ingredients: [{
        type: String,
        required: [true, "Les ingredients sont requis"],
        match: /^[A-Za-zÀ-ÿ0-9\s',.\-()/%°]+$/
    }],
    instructions: [{
        type: String,
        required: [true, "Les instructions sont requises"],
        // match: /^[A-Za-zÀ-ÿ0-9\s'-]{2,}$/
    }],
    prepTime: {
        type: Number,
        required: [true, "Le temps de préparation est requis"],
        match: /^[0-9]{1,3}$/
    },
    cureTime: {
        type: Number,
        required: [true, "Le temps de cuisson est requis"],
        match: /^[0-9]{1,3}$/
    },
    difficulty: {
        type: String,
        required: [true, "La difficulte est requise et est entre facile, moyen, difficile"],
        enum : ['facile','moyen', 'difficile']
    },
    category: {
        type: String,
        required: [true, "La categorie est requise et est entre entrée, plat ou dessert"],
        enum : ['entrée','plat', 'dessert']
    },
    image: {
        type: String,
    }
})

const recipeModel = mongoose.model("recipe", recipeSchema)

module.exports = recipeModel