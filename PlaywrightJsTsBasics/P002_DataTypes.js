/*
Variable -->
to allocate memory for storing data, 
variable is a name of memory location where we can store data

1. Var (older way of declaring variable )
Modern way of declaring varible is using 
2. let (mutable) and 3. const (immutable)keywords
js is dynamically typed language, so we dont need to specify the data type of variable


Two types of data types in js
1. primitive data types >Primary and value based,  primintive data types are immutable, they are stored in stack memory
number, string, boolean, null, undefined, from ES6  added symbol, bigint
symbol(NA Automation), bigint(NA Automation)

2. non-prinitive data types >reference based data types, they are objects, arrays, functions, etc.
 non-primitive data types are muatble, they are stored in heap memory
object, array, function, date, regex, map, set, weakmap, weakset
*/ 

/*
any variable can hold any type of data, we can chnage the data type of variable at any time

any numerical data like positive integer or negetive integer or decimal number is considered as number
we store as number type
*/

let age = 25;
console.log("age is:", age);

let salary = 250000.60;
let temperateure = -10.5 ;
console.log("salary is: ", salary);
console.log("salary is: " + salary);
console.log("temperature is: ", temperateure);

/*
typeof operator is used to find the data type of variable

*/

let isMarried = false;
let email;
let address = null;


console.log("Data type of salary is: ", typeof salary);
console.log("Data type of temperature is: ", typeof temperateure);

console.log("Data type of isMarried is: ", typeof isMarried);
console.log("Data type of email is: ", typeof email);
console.log("Data type of address is: ", typeof address);
console.log("Data type of age is (before change): ", typeof age);
age = "25 years";
console.log("Data type of age is (after change): ", typeof age);

/*
String is used as primitive data type example: "John" or 'John' 
or `John`  (backtick added in ES6)
, also as object data type.

*/
let user = "John";
let phone = 'p';
let hello = ``;
email = "john@example.com";
console.log("Data type of user is: ", typeof user);
console.log("Data type of phone is: ", typeof phone);
console.log("Data type of hello is: ", typeof hello);
console.log("Data type of email is: ", email);
console.log("Data type of email is: ", typeof email);

//temlate strings (added in ES6) are enclosed in backticks, and can contain placeholders
//  for variables or expressions, which are indicated by the ${expression} syntax.
const profile = " My name is ${user} and my email is ${email}";
console.log("profile is: ", profile);

const profile2 = `Bro this is use of backtick where write multiple lines of string
  My name is ${user} and my email is ${email}
`;
console.log("profile2 is: ", profile2);


// string with "" or ''

let year = 2024;
console.log("year is: ", year);
console.log("year is: "+ year);

console.log(`year is: ${year}`); // using backticks and template literals

const request = `{
  "name": "${user}",
  "email": "${email}",
  "age": ${age},
  "isMarried": ${isMarried},
  "address": ${address},
  "salary": ${salary},
  "temperature": ${temperateure},
  "phone": "${phone}"
    }`;
console.log("request is: ", request);

/*
-if varibale declared without any value, it is considered as undefined
*/

let city;
console.log("city is: ", city);
console.log("Data type of city is: ", typeof city);


/* null is a special value that represents the absence of any object value.
or no known or sometimes we can specify data intentionally as null to indicate 
that it is empty or unknown.
*/
let country = null;
console.log("country is: ", country);
console.log("Data type of country is: ", typeof country);
// typeof country  gives object.  it is a hitorical legacy definition 
// and it is a bug in js, it should be object but it is null


/*BigInt is a new primitive data type added in ES2020, it is used to represent 
 integers that are too large to be represented by the Number type.
BigInt : for bigint numbers we need to add n at the end of number,
 otherwise it will be considered as number type
*/ 

let number = 1234567890123456789012345678901234567890;
console.log("number is: ", number);
console.log("Data type of number is: ", typeof number);


let bigValue = 1234567890123456789012345678901234567890n;
console.log("bigIntValue is: ", bigValue);
console.log("Data type of bigIntValue is: ", typeof bigValue);

console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991
let maxSafeInteger = 9007199254740991;
console.log("maxSafeInteger is: ", maxSafeInteger);
console.log("Data type of maxSafeInteger is: ", typeof maxSafeInteger);

let bigSafeInteger = 90071992547409913n;
console.log("bigSafeInteger is: ", bigSafeInteger);
console.log("Data type of bigSafeInteger is: ", typeof bigSafeInteger);


// symbol type is a new primitive data type added in ES6,
//  it is used to create unique identifiers for objects. applicable for objects
// to declare symbol we need to use Symbol() function,
//  it takes an optional description as an argument

let sym1 = Symbol("id");
let sym2 = Symbol("name");

console.log("sym1 is: ", sym1);
console.log("sym2 is: ", sym2);
console.log("Data type of sym1 is: ", typeof sym1);
console.log("Data type of sym2 is: ", typeof sym2);


let employee ={
  empname: "John",
  empId: 123,
}

console.log("employee is: ", employee);
console.log("Data type of employee is: ", typeof employee);

//Hr application , I want to assign Pid

employee.Pid = 101;
// js is case sensitive, so Pid and pid are different properties
//Finance team, I want to assign Pid
employee.pid = 201;

console.log("employee after adding Pid and pid is: ", employee);

//symbols are unique and immutable, even if they have the same description, 
// they are considered different symbols
// so symbol will solve the problem of property name collision in objects or overwriting of properties in objects,

let hrPid = Symbol("Pid"); //key1
let financePid = Symbol("Pid"); //key2

//sytax to assign symbol type value as property []:ObjectName[variableName]

employee[hrPid] = 101;
employee[financePid] = 201;

console.log("employee after adding hrPid and financePid is: ", employee);
console.log("Data type of employee is: ", typeof employee);
console.log("employee[hrPid] is: ", employee[hrPid]);  //101
console.log("employee[financePid] is: ", employee[financePid]); //201

console.log("employee.hrPid is: ", employee.hrPid); //undefined

let student1={
   age: 20,
  grade: "A"
};

let student2={
  age: 22,
  grade: "B"
};

console.log("student1 is: ", student1);
console.log("student2 is: ", student2);

//allocate some unique id to these students, so that we can identify them uniquely

let studentname = Symbol("name");

student1[studentname] = "fuck";
student2[studentname] = "hell"; // Assigning the same symbol to student2

console.log("student1 after adding studentId is: ", student1);
console.log("student2 after adding studentId is: ", student2);




/*object is a non-primitive data type, it is used to store collections of data and more complex entities.
Any real time entity which has state and behaviour can be represented as object in js
object can declared using object literal syntax, 
constructor function, 
or class syntax (added in ES6)

1. object literal syntax:   Key-value pairs are defined within curly braces {}.
2. class syntax:  A syntactic sugar over the constructor function approach, providing a 
more structured way to define objects and their behavior (added in ES6)
3. constructor function:  A function that is used to create objects with
 a specific structure and behavior.
4. Object.create() method:  A method that creates a new object 
with the specified prototype object and properties.

*/

//{} ===> object literal 

    let person = {};
    console.log("person is: ", person);
      console.log("Data type of person is: ", typeof person);
    
    let person2 = {
        id: 1,
        name: "John",
        age: 25
    };
    console.log("person2 is: ", person2);//{ id: 1, name: 'John', age: 25 }
    console.log("Data type of person2 is: ", typeof person2);//object

    /* 1. Read the value of object property using dot notation or bracket notation
    1. dot notation:  objectName.propertyName
    2. bracket notation:  objectName["propertyName"]

    bydefault in Js all keys of object are string type, 
    if we use number as key it will be converted to string
    */
    // dot notation
    console.log("person2 id is: ", person2.id);
    console.log("person2 name is: ", person2.name);
    console.log("person2 age is: ", person2.age);

    // bracket notation
    console.log("person2 id is: ", person2['id']);
    console.log("person2 name is: ", person2[`name`]);
    console.log("person2 age is: ", person2["age"]);


    /* 2. Add nad/or Updatenew property to object or modify existing property,
     we can use dot notation or bracket notation
    property editing or adding new property to object is called mutating the object
    objectName.propertyName = value;  //dot notation
    objectName["propertyName"] = value;  //bracket notation
     */

    person2.email = "john@example.com";
    person2["address"] = "123 Main St";
    person2.age = 26; //updating existing property
    console.log("person2 after adding new properties is: ", person2);


    /* 4. Delete property from object, we can use delete operator
    Syntax: delete objectName.propertyName;  //dot notation
    Syntax: delete objectName["propertyName"];  //bracket notation
   */

   delete person2.age;
   console.log("person2 after deleting age property is: ", person2);



//Variables : is name of storage location where we can store data, 
// variable is used to allocate memory for storing data

// what is difference b/n  var and Let and const
// var is function scoped, let and const are block scoped
// var can be re-declared and updated, let can be updated but not re-declared, const cannot be updated or re-declared
// var is hoisted to the top of its scope and initialized with undefined, let and const are hoisted to the top of their scope but not initialized

//Hoisting is a behavior in JavaScript where variable and
//  function declarations are moved to the top of their containing scope during the compilation phase. 
// This means that you can use variables and functions before they are declared in the code. However, 
// it's important to note that only the declarations are hoisted, not the initializations.

//var (older/not recomended,) let muatble const immutable

//var    -scope : Gloal + functional  -redeclration and reassigment alloed - hoisting allowed
//Let  - scope : Globale + block      - redeclaration not allowed - hoisting not allowed 
// but let variable is hoisted to the top of its block scope but not initialized, 
// so it will throw a ReferenceError if accessed before declaration
//const - scope : Globale + block      - redeclaration not allowed - hoisting not allowed

let id1 = 101;
const fname= "jay";

/*   -----Scope-----
1. Global : varibale declare inside js file and outside any block, 
function is called global scope variable which we can access everywhere in file
 - var , Let and const


 2. Funactional/Local
 Varibale declared inside any function then we canaccess it within function
 -var

 3. Block scope
 any thing which is enclosed within {} are called block scope
 varibale declared insdie block can access within box
 -let and const
*/

console.log("_  redclaration & reinitianlzation")

//var is allowed redeclaron and reintialization
var id= 101;
var id = 201;
console.log(id);//201
var id="jay"
console.log(id)//jay

//reassignment
id=302;
console.log(id);//301

id = "phone"
console.log(id); // phone

//let : redeclartionis not allowed and re initialization is allowed

let toolName = "Pw"
//cannot redeclare block-scope varibale 'toolname'

//let toolName = "sl"  >>  get error
toolName = "sl"
console.log(toolName); //sl


//const    redeclarion and reintialization not allowed

const vendorName = "ms"
// const vendorName = "hp"   >>> error  can not redeclare block scope varoable
 vendorName = "ibm"   //  we dont see/get any error at compilation 
 // but runtime we get interpriter error and the error is >>> Typeerror : assigment to constant varible 


 console.log("---------------------------")
 /*
 Var : Global + functional
 Let/const : globale + block

 */
var fname1 = "chinna";
let email1 = "fuck@gamil.com";
const location = "US";

console.log(fname1,email1, location);

