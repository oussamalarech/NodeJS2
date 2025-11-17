const fs = require("fs");

// 1. Create welcome.txt
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) return console.log(err);
  console.log("welcome.txt created!");

  // 2. Read it
  fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) return console.log(err);
    console.log("File content:", data);
  });
});
