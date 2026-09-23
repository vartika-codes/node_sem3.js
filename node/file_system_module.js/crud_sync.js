// curd
// async
// callback based method
// promises based method


import fs from 'fs'

fs.writeFileSync("notes.txt", "Hello")

const data = fs.readFileSync("notes.txt", "utf8")
console.log("Data: ", data);

// update the file
fs.appendFileSync("notes.txt", "Hello World")

//delete the file 
fs.rmSync("notes.txt")

//no undo for deleted file..rather recreate or restore from bin