console.log("hello dont worry i am a tuninng...");

const fs = require("fs");

const express = require("express");


class PersonInformation {
  constructor(Name, rollnumber, age, cpi, Class) {
   this.name = Name
  this.rollnumber = rollnumber;
  this.age = age;
  this.cpi = cpi;
  this.Class = Class;
  }
}
//   PersonInformation {
//     name: 'Riya',
//     rollnumber: 9,
//     age: 18,
//     cpi: 9.6,
//     Class: 'CE'
//   },
const studnetData = [
  new PersonInformation("Hetansh", 1, 18, 8.5, "IT"),
  new PersonInformation("Rahul", 2, 19, 7.8, "IT"),
  new PersonInformation("Priya", 3, 18, 9.1, "CE"),
  new PersonInformation("Amit", 4, 20, 8.2, "ME"),
  new PersonInformation("Neha", 5, 19, 9.4, "CE"),
  new PersonInformation("Jay", 6, 18, 7.5, "IT"),
  new PersonInformation("Sneha", 7, 20, 8.8, "EC"),
  new PersonInformation("Karan", 8, 19, 6.9, "ME"),
  new PersonInformation("Riya", 9, 18, 9.6, "CE"),
  new PersonInformation("Yash", 10, 20, 8.0, "IT"),
];

// console.log(studnetData)


fs.writeFileSync("data.json", JSON.stringify(studnetData));

// console.log("file is created");

module.exports = studnetData;