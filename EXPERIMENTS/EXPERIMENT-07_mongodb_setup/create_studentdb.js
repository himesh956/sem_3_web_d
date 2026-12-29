// Experiment 07: Create database "studentDB" with collection "students"
const studentDB = db.getSiblingDB("studentDB");

if (!studentDB.getCollectionNames().includes("students")) {
  studentDB.createCollection("students");
  print("Collection 'students' created in database 'studentDB'");
} else {
  print("Collection 'students' already exists in database 'studentDB'");
}

print("Databases on this server:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print("Collections in studentDB:");
printjson(studentDB.getCollectionNames());
