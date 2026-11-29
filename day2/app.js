const fs = require("fs");

// Write a file
fs.writeFile("sample.txt", "Hello Node.js", (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("File created successfully");

        // Read the file
        fs.readFile("sample.txt", "utf8", (err, data) => {
            if (err) {
                console.log(err);
            } else {
                console.log("File content:", data);
            }
        });
    }
});