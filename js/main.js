
// if (x >= 0) console.log("Posative");
// else if (x < 0) console.log("Negative");
// else console.log("Enter a valid number");


// if (x % 2 == 0) console.log("Even");
// else console.log("Odd");


//======================================================================= prime num
// var x = +prompt("Please Enter Any number")
// var koob = "Empty"

// for (var i =2 ; i<x ; i++){

// if (x%i ==0){
// koob = "full"
// break
// }

// }

// if (koob =="Empty")console.log("Is prime");
// else console.log("not prime");


//======================================================================= FizzBuzz
// for (var i = 1; i <= 100; i++) {

//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log(i+"FizzBuzz");
//     }

//     else if (i % 3 === 0) {
//         console.log(i+"Fizz");
//     }

//     else if (i % 5 === 0) {
//         console.log(i+"Buzz");
//     }

//     else{
//        console.log(i);  
//     }
// }

//=========================================================================
// for(i=1; i<=3; i++ ){
//     var x = +prompt("Please Enter Any number")

//     if(x==10){
//  console.log(x);
//  break
//     }

//    else{
// continue
//    }

// }

//=========================================================================
// var random =Math.floor(Math.random() * 10); 
// console.log(random);

// for( ; ; ){
//     var number = +prompt("Guess The Number")
//     if(number==random){
//  console.log("will done");
//  break
//     }   
// }
//==========================================================================

// var random =Math.floor(Math.random() * 10); 
// console.log(random);

// for(i=1 ;i<=5 ;i++ ){
//     var number = +prompt("Guess The Number")

//     if(number>random){
//  console.log("Too Cold");
//     }   
//      else if(number<random){
//  console.log("Too Hot");
//     }

//     else{
//       console.log("will done");
//       break  
//     }
// }
//==========================================================
// var userEmail = prompt("Please Enter Your Email")
// var userPass = prompt("Please Enter Your Password")

//  var x=1 // start from trying

// while(userEmail != "ahmed@gmail.com" || userPass != "12345A"){


//   x++ // repetation
//   alert("Try again");

//  if(x<=3){ // no. of trying
//   userEmail = prompt("Please Enter Your Email")
//   userPass = prompt("Please Enter Your Password")
// }
// else{
//   alert("sorry! you enter Email and Password 3 times")
//   break
// }
// }
//========================================================

// function startLogin(){

// var userEmail = prompt("Please Enter Your Email")
// var userPass = prompt("Please Enter Your Password")

// var x = 1; // start from trying

// while(userEmail != "ahmed@gmail.com" || userPass != "12345A"){

//   x++ // repetation
//   alert("Try again");

//   if(x<=3){ // no. of trying
//     userEmail = prompt("Please Enter Your Email")
//     userPass = prompt("Please Enter Your Password")
//   }
//   else{
//     alert("sorry! you enter Email and Password 3 times\nwait 3 seconds...")

//     setTimeout(startLogin,3000) // start from trying after 1 sec
//     break
//   }
// }

// }

// startLogin();

//================================================================================


var useremail = prompt("Please enter your email");
var userpass = prompt("Please enter your password");

var number_of_tries = 0

while (useremail != "aaaa" || userpass != "45") {
  
  number_of_tries++

  if (number_of_tries < 3) {
    useremail = prompt("Please enter your email");
    userpass = prompt("Please enter your password");
  } 
  else {
    alert("You tried too many times.");
    break;
  }
}

if (useremail == "aaaa" && userpass == "45") {
  alert("Successfully logged in");

  var number_of_questions = +prompt("Please enter number of questions");
  var operators = ["+", "-", "*", "/"];
  var score = 0;

  for (var i = 1; i <= number_of_questions; i++) {
    var num1 = Math.floor(Math.random() * 10);
    var num2 = Math.floor(Math.random() * 10);
    var operation = operators[Math.floor(Math.random() * operators.length)];

    var useranswer = +prompt(`${i}. ${num1} ${operation} ${num2} =`);
    
    var correctanswer;

    if (operation == "+") {
      correctanswer = num1 + num2;
    } 

    else if (operation == "-") {
      correctanswer = num1 - num2;
    }

    else if (operation == "*") {
      correctanswer = num1 * num2; 
    } 

    else if (operation == "/") {
      correctanswer = num1 / num2;
    }

    if (useranswer === correctanswer) {
      alert("Good job!");

      score++;
    } 
    else {
      alert("Wrong answer! The correct answer was " + correctanswer);
    }
  }
  alert("Your final score is: " + score + " out of " + number_of_questions);
}
