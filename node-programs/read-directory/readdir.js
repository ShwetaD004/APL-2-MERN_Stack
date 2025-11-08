const fs = require("fs");

// Reading contents of current directory
fs.readdir(".", (err, files) => {
  if (err) {
    console.error("Error reading directory:", err);
    return;
  }
  console.log("Files and Folders in Current Directory:\n");
  files.forEach((file) => {
    console.log(file);
  });
});
