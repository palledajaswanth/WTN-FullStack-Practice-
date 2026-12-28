const message = "Hello WTN";

const buffer = Buffer.from(message);

console.log("Original String:", message);
console.log("Buffer:", buffer);
console.log("Buffer Length:", buffer.length);
console.log("Decoded String:", buffer.toString());
console.log("Hexadecimal:", buffer.toString("hex"));