let a = 1;
let b = 2;

[a,b] =[b,a];

console.log(a);
console.log(b);

const colors = ["red" , "green", "blue", "black", "white"];

[colors[0], colors[4]] = [colors[4], colors[0]];

console.log(colors);

const [firstColor, seconColor, thirdColor,...extraColors] = colors;

console.log(firstColor);
console.log(seconColor);
console.log(thirdColor);
console.log(extraColors);

const person1 = {
  firstName : "Tauhidul",
  lastName : "Islam",
  age : 23,
  job : "student",
};

const person2 = {
  firstName : "Kamrul",
  lastName : "Islam",
  age : 30,
  job : "banker",
};

const {firstName,lastName,age,job ="unemployed"} = person2;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

function displayPerson({firstName, lastName, age, job = "unemployed"}){
  console.log(`Name: ${firstName} ${lastName}`);
  console.log(`age: ${age}`);
  console.log(`job: ${job}`);
};

displayPerson(person1);