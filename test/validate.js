// Tests locaux sans base de données : validation du schéma et construction des requêtes
const assert = require('assert');
const Person = require('../models/Person');

const ok = new Person({ name: 'John', age: 30, favoriteFoods: ['pizza'] });
assert.strictEqual(ok.validateSync(), undefined, 'un document valide doit passer');

const noName = new Person({ age: 30 });
assert.ok(noName.validateSync().errors.name, 'name est requis');

const badAge = new Person({ name: 'X', age: 'abc' });
assert.ok(badAge.validateSync().errors.age, 'age doit être un nombre');

const q = Person.find({ favoriteFoods: 'burritos' }).sort({ name: 1 }).limit(2).select({ age: 0 });
assert.deepStrictEqual(q.getOptions().limit, 2);
assert.deepStrictEqual(q.getFilter(), { favoriteFoods: 'burritos' });
console.log('Tests Mongoose OK');
