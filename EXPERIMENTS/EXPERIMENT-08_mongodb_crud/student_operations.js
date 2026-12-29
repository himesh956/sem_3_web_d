// Experiment 08: CRUD operations on studentDB.students
const students = db.getSiblingDB("studentDB").students;

// Start fresh so this script can be re-run
students.deleteMany({});

print("=== 1. INSERT 5 student records ===");
const insertResult = students.insertMany([
  { name: "Himesh", rollNo: "CSE101", branch: "CSE", age: 19 },
  { name: "Aarav",  rollNo: "CSE102", branch: "CSE", age: 21 },
  { name: "Riya",   rollNo: "CSE103", branch: "IT",  age: 22 },
  { name: "Kunal",  rollNo: "CSE104", branch: "ECE", age: 20 },
  { name: "Neha",   rollNo: "CSE105", branch: "CSE", age: 23 }
]);
print("Inserted documents: " + Object.keys(insertResult.insertedIds).length);
printjson(students.find().toArray());

print("=== 2. FIND students older than 20 ===");
printjson(students.find({ age: { $gt: 20 } }).toArray());

print("=== 3. UPDATE a student's age using $set (Kunal: 20 -> 21) ===");
const updateResult = students.updateOne({ name: "Kunal" }, { $set: { age: 21 } });
print("Matched: " + updateResult.matchedCount + ", Modified: " + updateResult.modifiedCount);
printjson(students.findOne({ name: "Kunal" }));

print("=== 4. DELETE one student (Neha) ===");
const deleteResult = students.deleteOne({ name: "Neha" });
print("Deleted: " + deleteResult.deletedCount);

print("=== Final collection ===");
printjson(students.find().toArray());
