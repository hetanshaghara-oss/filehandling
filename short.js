
const fs = require("fs")
// fs.writeFileSync("myname.txt","this is the data")

const students = require("./app");
// console.log(students);
let shortingStudent = [];

for (let i = 0; i < students.length; i++) {
//   console.log(students[i].name);
     if(students[i].cpi >= 8){
         shortingStudent.push(students[i].name)
     }
}

fs.writeFileSync("CPiSHORTING.txt",JSON.stringify(shortingStudent))