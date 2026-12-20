/*
Type casting
Converting data type into other type

1. Implict casting (Type Coercion)
- Automatic conversion by JsEngine
- Applicable to string, number, boolean 

2. Explicit Casting
- Manul Conversion
Number() Constructor
String() Constructor
Boolean() Constructor


Rule>>   For type conversion data type must be compatible 
*/

//implicit  >> String conversion  

"hello" + 100 + True // string  hello100True

// number/boolean  ====> 

    let x1 ="200"+100+true;
    console.log(x1);// 200100true
    console.log(typeof x1) //String

    let x2 = 100+50+true+"90"  // 150+1+"90"
    console.log(x2);// 150190
    console.log(typeof x2) //String

    console.log(50+true); //51
    console.log("50"+true);//50true

    let x3 = 100+false+"50"+true   //10050true

    //implicit  >> number converion     -, *, /, %    

    let x ="hello"-100
    console.log(x); //NaN
    console.log(typeof x)// number

    let y= "200"-100+true;
    console.log(x);// 200-100+1 
    console.log(typeof y)// number

      let z= 100-"50"/true;
    console.log(z);// (100-50)/1  =  50
    console.log(typeof z)// number

    console.log(90-"30"+true); //61    
    console.log("90"-"30"+true); //61
    console.log(100-false);//100

    // Explicit >>  Number()

    let s1= "1234";
    console.log(s1);
    console.log(typeof s1); //String
    console.log(s1+100); //1234100

    //String to number
    let StN = Number(s1);
     console.log(StN); //1234
    console.log(typeof StN); //number
    console.log(StN+100); //1334

    console.log(Number("hello")); //NaN
    console.log(Number(true)); //1

    //Explicit >>String()

    let n1 = 123;
    console.log(String(n1)); // "123"


    let bill = "total amount is 6000"
    let arr = bill.split(" ");
    let number = arr[arr.length-1] //data = arr[3]
    console.log(number); //6000
    number<10000?console.log("less"):console.log("greater"); //less

    /*
     truthy values
     -any true value in boolen context is called truthy
     - non zero number, non empty string

     falsy value
     -any false value in boolean context is falsy
     - 0, "", NaN, null, undefined  (5)
    */
   console.log(Boolen(-190)); //true
   console.log(Boolen("jay")); //true
   console.log(Boolen(10)); //true
   console.log(Boolen("X")); //true
   console.log(Boolen(" ")); //true

   console.log(Boolen(0)); //false
   console.log(Boolen("")); //fasle
   console.log(Boolen(null)); //false
   console.log(Boolen(NaN)); //false
   console.log(Boolen(undefined)); //false