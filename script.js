// // var, const,let
// var a=5; //initialize-first time give value
// // var : window mein add hota hai ,function scoped hota hai , can be declared again with no error 
// var b;//declare
// c=34;//not used ever 
// let a=6;// protect from error if declared again, window mein add nahi hota hai, block scoped hota hai
// const a=8;//const a; cannot use again and it it value cannnot change ever


//Temporal Dead Zone (tdz) - utna area jismein js ko pata to hai ki varible exist karta hai but usko access nahi kar sakte hai  line 11-15, not present in var but present in let and const
// console.log(a); // print on console



// let a=12 // Uncaught ReferenceError: Cannot access 'a' before initialization


//Hoisting impact per type
// hoisting-ek variable ko jab ham js mein banate hai to uske do hisse ho jaate hai uska declare part upar chla jaata hai aur uska initialize part wahi rehta hai isliye console se access kar sakte hai as undefined as declared part go to above part
// var-> hoist
//let,const->hoist but error  due to tdz


//Datatypes
//Primitives- aisi saari values jinko copy karne par ek real copy mil jaye
//string,number,boolean,null,undefined,symbol,bigint
//reference- inko copy karne par real copy nahi milegi but apko arrays refernce milega parent ka
//arrays,objects,functions

// let a=12;
// let b=a;
// a=14;// change value of a but not b because b is not declared with let or var so it is global variable and it is not affected by change in a

// let a=[1,2,3];
// let b=a;
// b.pop();// change in b will affect a because both a and b are reference to same array in memory

//string write inside - '' or "" or ``
// null ka matlab hai apne jaan boojh kar value nhi di baad mein dene ke liye
//unefined ka matlab hai ki apne ek variable banaya aur usey value nhi di to jo value by default milti hai vo undefined hota hai
//let a-undefined

//symbol-unique immutable value // future mein ham libraries use karenge ab is case mein kai baar kuch aise fields bhi hoti hai jinse similar ham bhi bana dete hai aur galti se hamari banaai hui fields ki original value ko change kar deta hai

//  let u1=Symbol("uid")
// let u2=Symbol("uid")
//output for checking symbols
// u1
// Symbol(uid)
// u2
// Symbol(uid)
// u1==u2
// false

// let obj={
//     uid:1,
//     name:"arpita",
//     age:19,
//     email:"aed",
// };
// let u1=Symbol("uid")
// obj[u1]=12;
// output this is how uid come -obj
// {uid: 1, name: 'arpita', age: 19, email: 'aed', Symbol(uid): 12}

// Number.MAX_SAFE_INTEGER -used to get largest integer limit
// 9007199254740991

//big int - 
// let a=9007199254740991n;
//output for showing different bigint
//a+12n
// 9007199254741003n
// a+2n
// 9007199254740993n

//arrays=[] objects-{},funtions-()

//Dynamic typing- js mein static typing nahi hai and yha par dynamic typing haia jiska data type ko change kar sakte hai baar baar
// typeof used to check the type of data
// typeof 12
// 'number'

// Type coercion (== vs ===):concept jismein apka ek type automatically convert ho jaega 
//eg= "5"+1 -o/p-"51"
//Truthy vs falsy values-0,false, null, "", undefined,NaN ,document.all->false and rest all true values
//o/p--
// !!""
// false
// !!null
// false
// !!1
// true

//NaN- failed mathematican operation

//Operators
//Arithematic,comparision ,logical, assignment,unary,ternary
//+ - / * % **(exponentiation)
//==,===,!=,!==,>=,<=,>,<
// 12=="12" true- not strict comparision
// 12==="12" false

// =,+=,-+,*=,/=,%=
// && || !
// +,-,!,typeof,++,--
// ?:

// type of tell the data type of variable which is used in primitive type mostly
// instanceof - check is variable a part of data type or object or not used in refernce value
// a=[]
// []
let a=[]
// undefined
// a instanceof Array
// true
// let b={}
// undefined
// b instanceof Object
// true
// b instanceof Array
// false

//!! used to check whether the value belong to truth or falsy

// Control flow statements
// if else else if -if(){} else if {} else {}
// switch(){
// case 1 :
//     break;
// case 2:
//     code
//     break;
// default:
// }

//Early return pattern -
// function getVal(val){
// if(val<100)return "A";
// else if(val<50) return "B"
// else return "D";
// }
// console.log(getVal(12));


//Loops-repeat karne ko
//for while do-while forEach for-of for-in
//kha se jaana hai ->kha tak jaana hai- for loop
//kha se jaana hai ->kab rukna hai->kaise jana hai -while loop
// for(start;end;change){

// }
// for(let i=1;i<101;i++){
//     console.log(i);
// }
// while(end){
//     //code
//     change
// }

//let i=1;
// while(i<32){
//     console.log(i);
//     i++;
// }

// do{

// }while(end)
// do{
//     console.log(i);
//     i++;
//  }while(i<10)
//break- used to break the loop
//continue-used to skip particular iteration in loop
//multiplication table
// for(let i=1;i<11;i++){
//     console.log(`5*${i}=${5*i}`);
// }

// input from user -prompt
// let val=prompt("give a number");



//Functions
// what - code tab chle when we want turant na chle and used for reusable code
// function dance(){  //create function//function defination
//     console.log("dance");
// }
// dance() // call function
 //not start from digits ,reserved keywords,special keywords

//  let fnc=function(){ // another way of creating functions with function name fnc // it is called function expression
//     console.log("heyhey");
//  };
//  fnc();

//fat arrow function
// let fnc=()=>{
//     console.log("hey");
// };
// fnc();

//parameters and arguments
// function dance(v1){ // parameters
//     console.log(`${v1} naach`);

// };
// dance("ghodha");// arguments- sending the values
// dance("gadha");

// function add(v1,v2){
//     console.log(v1+v2);
// };
// add();
// output-NaN
// function add(v1=1,v2=2){ // defaut parameters
//     console.log(v1+v2);
// };
// add();

// function abcd(...val){ //jab argument khi saare ho to hame utne hi paramters banane padeghe toh isse bachne ke liye hum rest operator(...) ka use karte hai ... agar function ke parameter space mein lage to rest operator hai  
//     console.log(val);
// }
// abcd(1,2,3,4,5,6);
// function abcd(a,b,...val){ 
//     console.log(a);
//     console.log(b); 
//     console.log(val);
// }
// abcd(1,2,3,4,5,6);

// return mtlb jah se aaye ho vhi daal denge 
// function abcd(){
//      return 12;
// }
// console.log(abcd())

//First class functions-> functions ko values ki tarha treat kar sakte hai
// higher order functions -> jo return kare funtion ya fir accept kare ek function apne paramter mein
// function abcd(){
//      return function(){
//         console.log("hey");
//      }
// }
// abcd()();

// function abcd(val){
//      val()
// }
// abcd(function (){
//         console.log("hey");
//      });

// Pure vs impure function
// aisa function jo ki bhr ki value ko na badle - pure function
// function ab(){
//      console.log("h");
// }
// ab();
// // aise function jo ki bhr ki value ko bdle- impure
// let a=12;
// function abcd(){
//     a++;
// }
// abcd()
// console.log(a);

// Closures- ek aisa funtion jo ki return kare ek aur funtion aur return hone waale function hamesha use karega parent function ka koi bhi variable
// function ab(){
//     let a=12;
//     return function(){
//         console.log(a);
//     }
// }
// ab()();
//IIFE (Immediately Invoked functions Expressions) -> provide private variable
// (function(){
//     console.log("hey");
// })();

//Hoisting-function ko likne se phele chla paa rhe ho ->means we declare function later and call it phele
//no hoisting in function expression 
// function get(...score){ // add multiple values
//     let total=0;
//     score.forEach(function (val){
//         total+=val;
//     });
//     console.log(total);
// }
// get(10,29,14,27,99);
//DiscountCalculator using hof
// function discountCalculator(discount){
//     return function(price){
//         return price-price*(discount/100);
//     };
// };
// let discounter=discountCalculator(10);
// console.log(discounter(200));


//Build a counter using closure
// function counter(){
//     coun =0;
//     return function(){
//         coun++;
//         return coun;
//     };
// };
// // let c=counter();
// // console.log(c());
// // console.log(c());
// // let d=counter();
// // console.log(d());
// // o/p 1
// //  2
// //  1



// //Arrays - can store multiple heterogeneous data types
// // let arr=[10,20,30,50,34];
// // console.log(arr[0]);
// // console.log(arr[5]);
// // o/p
// // 10
// // undefined
// //arr[2]=13;// modified
// let arr=[1,2,3,4,5];
// arr.push(7000);
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.shift();// remove first element
// console.log(arr);
// arr.unshift(0);// add value to first position
// console.log(arr);
// arr.splice(2,1); // 2 -kha se value hatani hai aur - kitni hatani hai , splice(position,how many values to remove)
// console.log(arr);
// arr.slice(2,1);
// console.log(arr);
// let newa=arr.slice(0,3);// slice do not change in current array it gives a copy of array of the elemets came are from starting index to end index -slice(start index,end index) and store it in another variable
// console.log(newa);
// arr.reverse();
// console.log(arr);
// arr.sort();// used to sort characters and alphabets only not numeric values
// let sr=arr.sort(function(a,b){ // descending order
//     return b-a;
// });
// console.log(arr);
// let ascending=arr.sort(function(a,b){
//     return a-b;
// });
// console.log(arr);
// arr.forEach(function (val) { // run for each value in the function always take a function as parameter
//     console.log(val);
// });
// // map sirf tab use karna hai jab hame naya array banana hai pichle array ke data ke basis par
// // map dikte hi saath mein ek blank array bana liya karo
// let newarr=arr.map(function(val){});
// console.log(newarr);
// let newar=arr.map(function(val){
//     return 12;
// });
// console.log(newar);
// //filters
// let ne=arr.filter(function (val){ // only those values wil come which return true and filter array on the basis of condition and make new array
//     if(val>4)return true;
// });
// console.log(ne);
// // reduce
// // reduce karna array ko ek single value mein
// let ans=arr.reduce(function(accumulator,val){
//     return accumulator+val;
// },0);
// console.log(ans);
// // accumulator stores the value and current change its value each time the val value added to accumualator which remebers it's old value and starting value of accumulator is 0

// // find 
// let va=arr.find(function(val){
//    return val===1; 
// });
// console.log(va);// if found returns the first element found  else undefined value

// // any-> return true if atleast one can satisfy the condition else false
// let a=[10,30,40,70,90];
// let any=a.some(function(val){
//     return val>85;
// })
// console.log(any);
// //every-> return true if all satisfies the condition else false
// let every=a.every(function(val){
//     return val>85;
// })
// console.log(every);

// // destructuring
// let [r,b, ,c]=a;
// console.log(r);
// console.log(c);

// let arr2=[...a];// used for copying the array and this is called spread operator any changes in both do not effect each other
// console.log(a);
//a.splice(1,0,"Red","Blue");// splice can also use to add elements at a particular index as remove elements has 0
//merge array using spread operator
// let n=[...a,...arr];
// console.log(n);

// objects
//get detail about one thing we make objects else we make errors for many things detail

// let obj={//key value structure
//     name:"harsh",
//     age:26,
//     khaana:"Daal chawal"
// };
// console.log(obj.name);// acess objects
// console.log(obj['name']);
// let aa="name";
// console.log(obj.aa);//cannot get results as it could not find aa , whatever we write after obj. it is only variable which is find whereas we can do this
// console.log(obj[aa]);
// //destructuring- mostly used in nested to prevent access long again and 
// let {name,age}=obj;
// console.log(age);
// //accesing keys
// //looping
// //for (variable in obj)

// for(let key in obj){
//     console.log(key);
// }
// for(let key in obj){
//     console.log(obj[key]);
// }
// for(let key in obj){
//     console.log(key,obj[key]);
// }
// console.log(Object.keys(obj));// gives the array of all the keys- Object.keys()
// console.log(Object.entries(obj));// arrays of arrays contain each key and value
// // copying objects
// let obj2={...obj};// occur with help of spread operator
// console.log(obj2);

// let obj3=Object.assign({},obj);// another way of copying object
// let obj4=Object.assign({price:Infinity},obj);
// console.log(obj3);
// console.log(obj4);
// // deep clone 
// // if we have nested objects then it is copy the top level values only and the nested one objects are passed as refernce when we copy through spread operator so this can be solved with the help of deep clone
// let ob={
//     name:"harsh",
//     age:34,
//     address:{
//         city:"Bhopal",
//     },
// };
// let coob=JSON.parse(JSON.stringify(ob));// deep cloning convert the object to string first and then to object again to clone the nested object to get the proper copy
// console.log(coob);
// // optional chaining - used to prevent errors while accessing the keys if they are not present 
// console.log(obj?.addres?.city);
// //console.log(obj.adres.city);// gives error
// //computed properties compute a already value of variable as a key in object
// let role='admin';
// let ob5={
//     name:"harsh",
//     age:34,
//     [role]:"harsh"
// };
// console.log(ob5);
// const user={
//     "first-name": "Harsh",
// };
// let{"first-name":firstName}=user;// to destructure first-name here whatever we use after : is the variable through which we can access the firstname
// console.log(firstName);
// // use Object.enteries() to print all key-value pairs as :
// //title:Javascript and so on 
// const course ={
//     title:"Javascript",
//     duration :"4 weeks",
// };
// Object.entries(course).forEach(function (val){
//     console.log(val[0]+": "+ val[1]);
// });


