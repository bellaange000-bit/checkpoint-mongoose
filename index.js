require('dotenv').config();
const mongoose = require('mongoose');
const Person = require('./models/Person');

const createAndSavePerson = (done) => {
  const person = new Person({ name: 'John', age: 30, favoriteFoods: ['pizza', 'burritos'] });
  person.save((err, data) => done(err, data));
};

const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => done(err, data));
};

const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => done(err, data));
};

const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => done(err, data));
};

const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => done(err, data));
};

const findEditThenSave = (personId, done) => {
  const foodToAdd = 'hamburger';
  Person.findById(personId, (err, person) => {
    if (err) return done(err);
    person.favoriteFoods.push(foodToAdd);
    person.markModified('favoriteFoods');
    person.save((err2, updated) => done(err2, updated));
  });
};

const findAndUpdate = (personName, done) => {
  const ageToSet = 20;
  Person.findOneAndUpdate({ name: personName }, { age: ageToSet }, { new: true }, (err, data) => done(err, data));
};

const removeById = (personId, done) => {
  Person.findByIdAndRemove(personId, (err, data) => done(err, data));
};

const removeManyPeople = (done) => {
  Person.deleteMany({ name: 'Mary' }, (err, data) => done(err, data));
};

const queryChain = (done) => {
  const foodToSearch = 'burritos';
  Person.find({ favoriteFoods: foodToSearch })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 })
    .exec((err, data) => done(err, data));
};

module.exports = {
  createAndSavePerson, createManyPeople, findPeopleByName, findOneByFood,
  findPersonById, findEditThenSave, findAndUpdate, removeById, removeManyPeople, queryChain,
};

// Exécution : connexion à MongoDB Atlas via MONGO_URI (fichier .env, non versionné)
if (require.main === module) {
  mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => createAndSavePerson((err, data) => {
      if (err) console.error(err);
      else console.log('Enregistré :', data.name);
      return mongoose.disconnect();
    }))
    .catch((err) => { console.error(err); process.exit(1); });
}
