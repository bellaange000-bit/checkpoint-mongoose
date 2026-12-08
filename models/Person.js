const mongoose = require('mongoose');

// Prototype : name (string, requis), age (number), favoriteFoods (tableau de strings)
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [{ type: String }],
});

module.exports = mongoose.model('Person', personSchema);
