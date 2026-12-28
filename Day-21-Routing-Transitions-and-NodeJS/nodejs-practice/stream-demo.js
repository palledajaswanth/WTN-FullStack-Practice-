const fs = require("node:fs");
const path = require("node:path");
const { pipeline } = require("node:stream");

const source = path.join(
    __dirname,
    "data",
    "students.json"
);

const destination = path.join(
    __dirname,
    "data",
    "students-copy.json"
);

const readStream = fs.createReadStream(source);

const writeStream = fs.createWriteStream(destination);

readStream.on("data", chunk => {
    console.log(
        "Received chunk:",
        chunk.length,
        "bytes"
    );
});

pipeline(readStream, writeStream, error => {
    if (error) {
        console.log("Stream error:", error.message);
    } else {
        console.log("File copied successfully.");
    }
});