const fs = require("fs");

// Reading contents of input.txt
fs.readFile("input.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("File Contents:\n");
  console.log(data);
});
