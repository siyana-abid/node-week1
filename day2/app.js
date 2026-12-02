const fs = require("fs");

fs.writeFile("sample.txt", "hello siyuuu", (err) => {
  console.log("file created");

  fs.readFile("sample.txt", "utf8", (err, data) => {
    console.log(data);

    fs.appendFile("sample.txt", " assalamu alaikum", (err) => {
      console.log("updated");
      fs.readFile("sample.txt", "utf8", (err, data) => {
        console.log("Updated content:", data);
      });
    });
  });
});




// const fs = require("fs");

// // Write a file
// fs.writeFileSync("sample.txt", "hello siyuuu");
// console.log("file created");

// // Read a file
// const data = fs.readFileSync("sample.txt", "utf8");
// console.log(data);

// // Append content
// fs.appendFileSync("sample.txt", " assalamu alaikum");
// console.log("updated");

// // Read updated content
// const updatedData = fs.readFileSync("sample.txt", "utf8");
// console.log("Updated content:", updatedData);