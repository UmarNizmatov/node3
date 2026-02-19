//masala 2
import fs from "node:fs";
import path from "node:path";
const studentsPath = path.resolve("./students.json");
try {
  const studentsData = JSON.parse(fs.readFileSync(studentsPath, "utf-8"));
  console.log("Students data:", studentsData);
} catch (error) {
  fs.writeFileSync(
    studentsPath,
    JSON.stringify(
      [
        { id: 1, name: "Ali", age: 22 },
        { id: 2, name: "Zarina", age: 20 },
        { id: 3, name: "Bekzod", age: 24 },
      ],
      null,
      4,
    ),
    "utf-8",
  );
  const studentsData = JSON.parse(fs.readFileSync(studentsPath, "utf-8"));
  console.log("Students data:", studentsData);
}
//masala 6
try {
  let notes = fs.readFileSync(path.resolve("./data/notes.txt"), "utf-8");
  console.log(`Notes:\n${notes}`);
  notes += "\n4. MongoDB bilan ishlash";
  fs.writeFileSync(path.resolve("./data/notes.txt"), notes);
  const updatedNotes = fs.readFileSync(
    path.resolve("./data/notes.txt"),
    "utf-8",
  );
  console.log(`Notes:\n${updatedNotes}`);
  fs.writeFileSync(
    path.resolve("./data/notes.txt"),
    "1. JavaScript asoslari\n2. Node.js modullari\n3. Express.js framework ",
  );
} catch (err) {
  fs.writeFileSync(
    path.resolve("./data/notes.txt"),
    "1. JavaScript asoslari\n2. Node.js modullari\n3. Express.js framework ",
  );
  let notes = fs.readFileSync(path.resolve("./data/notes.txt"), "utf-8");
  console.log(`Notes:\n${notes}`);
  notes += "\n4. MongoDB bilan ishlash";
  fs.writeFileSync(path.resolve("./data/notes.txt"), notes);
  const updatedNotes = fs.readFileSync(
    path.resolve("./data/notes.txt"),
    "utf-8",
  );
  console.log(`Notes:\n${updatedNotes}`);
  fs.writeFileSync(
    path.resolve("./data/notes.txt"),
    "1. JavaScript asoslari\n2. Node.js modullari\n3. Express.js framework ",
  );
}
