/*
Simple if statement used for validating single true condition

example : Base Url Validation 
- test for https/http protocal
- url should be null
-Url equality 


for string Equlaity 
1. for exact match use strict equality operator  ===
2. for partial match  use includes()
3. to convert string into uppercase/lowercase   toUpperCase()   toLowerCase()
*/

let cYaer = 2026;

if(cYaer===2026)
{
    console.log("Current Yaer Match")
}
// No Negetive statment is validation here

//Base urls much have https protocol
let url="https://www.google/com";
if(url.includes("https") || url.includes("https"))
{
    console.log("URL is Valid");
}

let actualUrl ="https://www.facebook.com";
let expectedUrl ="https://www.facebook.com";
if(actualUrl === expectedUrl){
    console.log("URL is Valid");
}


/*
if-else : to validate true and false status/result
Ex: Test for POST request satus code 201
*/

let statuscode=201;
if(statuscode === 201)
{
   console.log("User has been created"); 
}
else {
    console.log("post call has failed"); 
}


let responsecCode =260;
if(responsecCode>=200 && responsecCode<=299){
    console.log("User transaction has been completed"); // comes here
}
else{
    console.log("post call has failed");
}


let responsecCode1 =404;
if(responsecCode1>=200 && responsecCode1<=299){
    console.log("User transaction has been completed"); 
}
else{
    console.log("post call has failed");  // comes here
}



//Ladder if : we can use for multiple conditions evalutions

let num1 =100,num2 =200,num3 =300;
if(num1>num2 && num1>num3){
    console.log(`${num1} is greater than ${num2} and ${num3}`); 
}
else if(num2>num1 && num2>num3) {
   console.log(`${num2} is greater than ${num1} and ${num3}`);
}
else if(num2 ===num1 && num2 === num3) {
console.log(`${num2} , ${num1} and ${num3} are equal`);
}
else{
console.log(`${num3} is greater than ${num1} and ${num2}`);
}


let bName="Webkit".toLowerCase();
if(bName === "chromium"){
    console.log("test executing on chromium"); 
}
else if(bName === "webkit") {
    console.log("test executing on webkit"); 
}
else if(bName === "firefox") {
    console.log("test executing on firefox"); 
}
else{
console.log("Wrong Browser");
}



//Nested-if :used for dependent scenarios 
let score = 58;
if (score >= 40)
{
    if(score>=50 && score<=59 )
    {
   console.log("second class");
    }
    else if(score>=60 && score<=60 ){
        console.log("First class");

    }
    else if(score>=70 && score<=100 ){
        console.log("Distinction");

    }
    else{
     console.log("there is an issue of given marks");
    }
}
else if(score>=0 && score<=40){
   console.log("Failed");
}
 else{
     console.log("there is an issue of given marks");
    }

