//document.getElementById("count-el").innerText=5;
// let firstBatch = 5;
// let secondBatch = 7;
// let count = firstBatch + secondBatch;
// console.log(count);
// console.log(myAge);//reference error before initialized

// let myAge = 21;
// let humanDogRatio = 7;
// let myDogAge = myAge * humanDogRatio;
// console.log(myDogAge);

// let count = 5;
// count = 3; //reassigning a variable
// count = count + 2;
// count = count + 10;
// count = count - 2;
// console.log(count);

// lap1 = 32;
// lap2 = 22;
// lap3 = 44;
// function logLapTime() {
//   console.log("before" + totalTime);
//   let totalTime = lap1 + lap2 + lap3;
//   console.log(totalTime);
// }
// logLapTime();

//initialize the count as 0
//listen for clicks on the increment button
//increment the count variable when the button is clicked(log it out)
//change the count-el in the HTML to reflect the new count
let count = 0;
//searching for the element html document give element that has id of count-el
let countEl = document.getElementById("count-el"); //pass an argument=> give a function data to work with
let saveEl = document.getElementById("save-el");
console.log(countEl); //dont give the real html element but a model/ js representation of the html element

function increment() {
  count += 1;
  countEl.textContent = count; //text on the inside of the tags
}

//DOM -> document object model
/*
it is a way of how you use js to modify a website
document -> interaction with html document
object -> html docuemnt made into js datatype Object
model -> representation or modulation (not real html element)
<h2 id = "count-el"></h2> -> real thing
 let count = document.getElementById("count-el")-> model
*/

//save buttion
function save() {
 let countStr = count + " - ";
 //innerText struggels with human readable content that cant be scene
//  "-" make be not that human readable
 saveEl.textContent += countStr;
 countEl.textContent = 0;
 count = 0;
}
//strings dtype in javascript
let username = "per";
let message = "You have tree new notifications";
let messageToUser =message + ", " + username + "!"
console.log(messageToUser);

let name = 42;
let greeting = "Hi, my name is ";
let myGreeting = greeting + name;
console.log(myGreeting);

let points = 4;
let bonusPoints = "10";
//"4" + "10"
let totalPoints = points + bonusPoints;
console.log(totalPoints);