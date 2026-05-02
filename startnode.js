// setTimeout(()=>{console.log("How are you")},2000);

// console.log("Hello world");

// setTimeout(()=>{console.log("Hello Ashutosh Yadav")},1000);
// console.log("I am fine");
// let a=2;
// let b=3;
// const sum=a+b;
// console.log("Sum of the numbers is: ",sum);



// // file banane ke liye
// const fs = require("fs");
// fs.writeFileSync("test.txt", "Hello bhai");
// // us file ka data show karana karane ke liye
// const data = fs.readFileSync("test.txt");
// console.log(data.toString());


const { error } = require("console");
const fs = require("fs");
// console.log(fs);
fs.readFile("data.txt",(error,data)=>{console.log("async data is",data.toString())});

fs.writeFileSync("data.txt","First file using async in node");

const data=fs.readFileSync("data.ts");
console.log(data.toString());

// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.end("Server chal raha hai");
// });

// server.listen(3000);


function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

greet("Ashutosh", function () {
  console.log("Done");
});


const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Home Page 🚀");
});

app.get("/About", (req, res) => {
  res.send("about Us Page 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});