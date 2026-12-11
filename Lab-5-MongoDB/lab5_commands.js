// =====================================================================
// Laboratory 5: MongoDB
// Name   : Henry Taylee
// Course : BSIT
// Server : Local MongoDB 9.0.9 (mongodb://127.0.0.1:27017)
// File   : lab5_commands.js
//
// Run interactively:  mongosh
// Run as a file    :  mongosh --file lab5_commands.js
// =====================================================================

// ---------------------------------------------------------------------
// STEP 1 - Create the database and collection
// MongoDB creates a database or collection the first time data is stored.
// ---------------------------------------------------------------------
// In the interactive shell you can type:  use school
// Inside a .js file the equivalent call is use("school").
use("school")
db.createCollection("students")
/* OUTPUT
   { ok: 1 }
*/

// ---------------------------------------------------------------------
// STEP 2 - Insert documents
// 10 students total: 1 via insertOne(), 9 via insertMany().
// Each document has:
//   - an embedded object  : address { city, province }
//   - an array field      : grades [ ... ]
// ---------------------------------------------------------------------
db.students.insertOne({
  name: "Maria Santos", age: 19, course: "BSIT",
  grades: [90, 88, 92],
  address: { city: "San Pablo", province: "Laguna" }
})
/* OUTPUT
   {
     acknowledged: true,
     insertedId: ObjectId('6b1c0bee339929ae5b53e64f')
   }
*/

db.students.insertMany([
  { name: "Juan Dela Cruz", age: 18, course: "BSCS", grades: [85, 80, 78],
    address: { city: "Calamba", province: "Laguna" } },
  { name: "Ana Reyes", age: 20, course: "BSIT", grades: [95, 93, 97],
    address: { city: "Lucena", province: "Quezon" } },
  { name: "Mark Garcia", age: 21, course: "BSIS", grades: [75, 82, 79],
    address: { city: "Batangas City", province: "Batangas" } },
  { name: "Liza Mendoza", age: 18, course: "BSCS", grades: [88, 91, 86],
    address: { city: "Santa Rosa", province: "Laguna" } },
  { name: "Paolo Rivera", age: 19, course: "BSIT", grades: [70, 75, 72],
    address: { city: "San Pablo", province: "Laguna" } },
  { name: "Kim Torres", age: 22, course: "BSIS", grades: [83, 85, 80],
    address: { city: "Tanauan", province: "Batangas" } },
  { name: "Carla Bautista", age: 20, course: "BSCS", grades: [92, 89, 94],
    address: { city: "Calamba", province: "Laguna" } },
  { name: "Rico Aquino", age: 19, course: "BSIT", grades: [80, 78, 84],
    address: { city: "Lucena", province: "Quezon" } },
  { name: "Jenny Cruz", age: 21, course: "BSIS", grades: [87, 90, 85],
    address: { city: "Sto. Tomas", province: "Batangas" } }
])
/* OUTPUT
   {
     acknowledged: true,
     insertedIds: {
       '0': ObjectId('6b1c0bee339929ae5b53e650'),
       '1': ObjectId('6b1c0bee339929ae5b53e651'),
       '2': ObjectId('6b1c0bee339929ae5b53e652'),
       '3': ObjectId('6b1c0bee339929ae5b53e653'),
       '4': ObjectId('6b1c0bee339929ae5b53e654'),
       '5': ObjectId('6b1c0bee339929ae5b53e655'),
       '6': ObjectId('6b1c0bee339929ae5b53e656'),
       '7': ObjectId('6b1c0bee339929ae5b53e657'),
       '8': ObjectId('6b1c0bee339929ae5b53e658')
     }
   }
*/

db.students.countDocuments()
/* OUTPUT
   10
*/

// ---------------------------------------------------------------------
// STEP 3 - Query with find()
// Filter: BSIT students older than 18
// Projection: show name, age, course only (hide _id)
// Sort: name A to Z
// ---------------------------------------------------------------------
db.students.find(
  { age: { $gt: 18 }, course: "BSIT" },
  { _id: 0, name: 1, age: 1, course: 1 }
).sort({ name: 1 })
/* OUTPUT
   [
     { name: 'Ana Reyes', age: 20, course: 'BSIT' },
     { name: 'Maria Santos', age: 19, course: 'BSIT' },
     { name: 'Paolo Rivera', age: 19, course: 'BSIT' },
     { name: 'Rico Aquino', age: 19, course: 'BSIT' }
   ]
*/

// Sort by age descending, then name ascending to break ties, limit to 2.
db.students.find({}, { _id: 0, name: 1, age: 1 }).sort({ age: -1, name: 1 }).limit(2)
/* OUTPUT
   [
     { name: 'Kim Torres', age: 22 },
     { name: 'Jenny Cruz', age: 21 }
   ]
*/

// ---------------------------------------------------------------------
// STEP 4 - Query operators: $in, $or, $lt, $gte, $regex
// ---------------------------------------------------------------------
// $in - students whose course is either BSCS or BSIS
db.students.find(
  { course: { $in: ["BSCS", "BSIS"] } },
  { _id: 0, name: 1, course: 1 }
)
/* OUTPUT
   [
     { name: 'Juan Dela Cruz', course: 'BSCS' },
     { name: 'Mark Garcia', course: 'BSIS' },
     { name: 'Liza Mendoza', course: 'BSCS' },
     { name: 'Kim Torres', course: 'BSIS' },
     { name: 'Carla Bautista', course: 'BSCS' },
     { name: 'Jenny Cruz', course: 'BSIS' }
   ]
*/

// $or - age below 19 OR first grade at least 95
db.students.find(
  { $or: [ { age: { $lt: 19 } }, { "grades.0": { $gte: 95 } } ] },
  { _id: 0, name: 1, age: 1, grades: 1 }
)
/* OUTPUT
   [
     { name: 'Juan Dela Cruz', age: 18, grades: [ 85, 80, 78 ] },
     { name: 'Ana Reyes', age: 20, grades: [ 95, 93, 97 ] },
     { name: 'Liza Mendoza', age: 18, grades: [ 88, 91, 86 ] }
   ]
*/

// $regex - names that start with the letter M
db.students.find({ name: { $regex: /^M/ } }, { _id: 0, name: 1 })
/* OUTPUT
   [ { name: 'Maria Santos' }, { name: 'Mark Garcia' } ]
*/

// ---------------------------------------------------------------------
// STEP 5 - Update documents
// ---------------------------------------------------------------------
// $set - change one embedded field using dot notation
db.students.updateOne(
  { name: "Maria Santos" },
  { $set: { "address.city": "Los Banos" } }
)
/* OUTPUT
   {
     acknowledged: true,
     insertedId: null,
     matchedCount: 1,
     modifiedCount: 1,
     upsertedCount: 0
   }
*/

// $push - add a value to an array field (creates "honors" on that document)
db.students.updateOne(
  { name: "Ana Reyes" },
  { $push: { honors: "Dean's Lister" } }
)
/* OUTPUT
   {
     acknowledged: true,
     insertedId: null,
     matchedCount: 1,
     modifiedCount: 1,
     upsertedCount: 0
   }
*/

// $inc - add 1 to the age of every BSIT student
db.students.updateMany({ course: "BSIT" }, { $inc: { age: 1 } })
/* OUTPUT
   {
     acknowledged: true,
     insertedId: null,
     matchedCount: 4,
     modifiedCount: 4,
     upsertedCount: 0
   }
*/

// ---------------------------------------------------------------------
// STEP 6 - Delete documents
// Add two temporary records, then remove them.
// ---------------------------------------------------------------------
db.students.insertMany([
  { name: "Temp One", age: 17, course: "TEST", grades: [0] },
  { name: "Temp Two", age: 17, course: "TEST", grades: [0] }
])
/* OUTPUT
   {
     acknowledged: true,
     insertedIds: {
       '0': ObjectId('6b1c0bee339929ae5b53e659'),
       '1': ObjectId('6b1c0bee339929ae5b53e65a')
     }
   }
*/

db.students.deleteOne({ name: "Temp One" })
/* OUTPUT
   { acknowledged: true, deletedCount: 1 }
*/

db.students.deleteMany({ course: "TEST" })
/* OUTPUT
   { acknowledged: true, deletedCount: 1 }
*/

// ---------------------------------------------------------------------
// STEP 7 - Aggregation: average grade per course
// $match -> $project -> $group -> $sort
// ---------------------------------------------------------------------
db.students.aggregate([
  { $match: { age: { $gte: 18 } } },
  { $project: { course: 1, avgGrade: { $avg: "$grades" } } },
  { $group: { _id: "$course", courseAverage: { $avg: "$avgGrade" },
              students: { $sum: 1 } } },
  { $sort: { courseAverage: -1 } }
])
/* OUTPUT
   [
     { _id: 'BSCS', courseAverage: 87, students: 3 },
     { _id: 'BSIT', courseAverage: 84.5, students: 4 },
     { _id: 'BSIS', courseAverage: 82.8888888888889, students: 3 }
   ]
*/

// ---------------------------------------------------------------------
// STEP 8 - Index and explain()
// ---------------------------------------------------------------------
// BEFORE the index: full collection scan
db.students.find({ name: "Ana Reyes" }).explain("executionStats")
/* OUTPUT
   stage             : COLLSCAN
   nReturned         : 1
   totalDocsExamined : 10
   totalKeysExamined : 0
*/

db.students.createIndex({ name: 1 })
/* OUTPUT
   name_1
*/

// AFTER the index: index scan
db.students.find({ name: "Ana Reyes" }).explain("executionStats")
/* OUTPUT
   stage             : FETCH
   inputStage        : IXSCAN (indexName: name_1)
   nReturned         : 1
   totalDocsExamined : 1
   totalKeysExamined : 1
*/

// ---------------------------------------------------------------------
// FINAL CHECK
// ---------------------------------------------------------------------
db.students.countDocuments()
db.students.getIndexes()
/* OUTPUT
   10
   [
     { v: 2, key: { _id: 1 }, name: '_id_' },
     { v: 2, key: { name: 1 }, name: 'name_1' }
   ]
*/
