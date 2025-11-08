const fs = require("fs");

// 1️⃣ writeFile – Create or overwrite a file
fs.writeFileSync("example.txt", "This is an example file.");
console.log("1. File written successfully.");

// 2️⃣ appendFile – Add more data to the same file
fs.appendFileSync("example.txt", "\nAppended text to the file.");
console.log("2. Data appended successfully.");

// 3️⃣ readFile – Read contents of file
const data = fs.readFileSync("example.txt", "utf8");
console.log("3. File contents:\n" + data);

// 4️⃣ rename – Rename the file
fs.renameSync("example.txt", "renamed.txt");
console.log("4. File renamed successfully.");

// 5️⃣ unlink – Delete the file
fs.unlinkSync("renamed.txt");
console.log("5. File deleted successfully.");
