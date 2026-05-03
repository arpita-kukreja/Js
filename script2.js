// Advance JavaScript
// dom manipulation -:
//html se element select karna
//text badalna
// html badalna
// css badalna
//attribute
// event listeners

// select element by id
// let abcd=document.getElementById("abcd");// give h1 node of tree i.e document
// console.log(abcd);// ye ham use nhi karte hai agr hame element yani node ki value dekhni ho to kyoki ye kabhi kabhi normal tag  deta jo nhi open ho sake aur isliye iske alawa ham dir use karte hai
// console.dir(abcd);
// //select element by class 
// let abcdcla=document.getElementsByClassName("abcd");// give h1 node of tree i.e document and here we use elements as same class can be present in more than one element
// console.log(abcdcla) // gives a array type structure but not array

// // select with help of query selector
// let ab=document.querySelector("h1");// select the first found h1 only not rest and use most of the cases
// console.dir(ab);

// // select with help of query selector all
// let abc=document.querySelectorAll("h1");//select all h1 
// console.dir(abc);// look like array but not array

// // change the text
// ab.textContent="Hello I am Arpita";// change the content of html to the way we want and we change in textContent as text is present inside it you can see by expanding the output of ab and it shows like key value pair so thats why we access it like a object
// //In obove we can change anything out of object which shows the same text passes in html file like innerHtml aslo have same text so we can change any one of them to change the display of the screen and we can check where the text is present by expanding the output of ab or (element)

// ab.innerHTML="<i>hey</i>";// with help of innerHTML we can embedd or change the html inside the node
// console.dir(ab);
// ab.hidden=true;

// Attribute manipulation
// let a=document.querySelector("a");
// console.dir(a);
// a.href="https://www.google.com";// change the attribute href of a ;
// a.setAttribute("href","https://www.google.com");// another way of changing the value of attribute where the first value inside the bracket denotes the attribute whose value we want to change and the next value shows the new changes value of the attribute like .setAttribute(attribute,new value)

// console.log(a.getAttribute("href"));// getAttribute is used to get th value of the attribute in the html page like here href value is taken 


// // Remove attribute
// a.removeAttribute("href");// used to remove the attribute



// // Dynamic DOM manipulation
// // create element
// let h1=document.createElement("h1");// create and element
// h1.textContent="Hello ji";
// console.log(h1);

// //append /prepend karo jha bhi element chaiye waha
// document.querySelector("body").append(h1) //print or add a element on the scree after the script or code we have written that is at last  or he other way of writing this is given below
// document.body.appendChild(h1);//print or add a element on the screen after the script or code we have written that is at last 
// document.body.prepend(h1);//print or add a element on the screen before the script or code we have written that is first place 
// let h2=document.querySelector("h2");
// h2.remove();// used to remeve an element from body


// let h1=document.createElement("h1");
// h1.textContent="Hey mein bhr se aaya hu";
// document.querySelector("div").append(h1);

// js se css badalna
// let h1=document.querySelector("h1");
// // h1.style.color="red";
// //console.dir(h1);
// // h1.style.fontFamily="Giliroy";
// h1.classList.add("hel")// used to add style with the help of a class
// h1.classList.remove("hel");// used to remeove the styles or class if it is present in the element 
// h1.classList.toggle("hel");// if class is present then remove it and if not present in it than add it so works as toggling

//Practice
// Add a highlight class to every even item in a list
// let li=document.querySelectorAll("ul li:nth-child(2n)") // select each even element
// li.forEach(function(val) {
//     val.classList.add("hel");
// });



//browser mein page par koi bhi harkat karo event raise ho jaega
// kuch screen par ho aur apko reaction dean ho 
// event means some action has performed
// event listener matlb hai action par reaction dena
// let h1=document.querySelector("h1");
// h1.addEventListener("click",function(){ // run the function when the particular event we have stated occur like here is click ,,, add a listener whenever the event occur means addeventListener and in this we add a event first and than the function which should be applied on it
//     h1.style.color="red";
// });
// let p=document.querySelector("p");
// p.addEventListener("dblclick",function(){// double click the function will work
//     p.style.color="green";
// });
// function dblclick(){// double click the function will work
//     p.style.color="green";
// }
// p.addEventListener("dblclick",dblclick);// another way of adding a event listener 

// // remove the evnet listener
// p.removeEventListener("dblclick",dblclick);// pass the event want to remove and a function which you want to remove through it 

// let input=document.querySelector("input");
// input.addEventListener("input",function(ev){// any changes in the input will lead to run the function and wheenver we have a event listener we can access the data like here ev is variable name to access it
//     //console.log("type");
//     // console.log(ev);
//     //console.log(ev.data); // used to print the data which is type by user 
//     if(ev.data!==null){
//         console.log(ev.data); // print rthe data only when their is not print null as spacea or backspace is typed the null vlaue also come
//     }
// });

// change event tab chlata hai jab aapka koi input select ya text area mein koi change ho jaaye example and here the option value will be taken
// let se=document.querySelector("select");
// // se.addEventListener("change",function(det){
// //     console.log(det.target.value);
// // });
// let device=document.querySelector("#device");
// se.addEventListener("change",function(det){
//     device.textContent=`${det.target.value} Device Selected`;
// });

// keydown
// let h1=document.querySelector("h1");
// window.addEventListener("keydown",function(dets){// apply on full screen so that the whole html page will show action 
//     //console.log(dets.key);// print the keys which are typed on the screen or html whole page anywhere 
//     if(dets.key=== " "){
//         h1.textContent="spc";
//     }
//     else{
//         h1.textContent=dets.key;
//     }
    
// })


// let btn =document.querySelector("#btn");
// let fileinp=document.querySelector("#fileinp")
// btn.addEventListener("click",function(){
//     fileinp.click();
// });
// fileinp.addEventListener("change",function(det){// any change in file will lead to function run
//     // console.log(det.target.files[0].name);
//     const file=det.target.files[0];
//     if(file){
//         btn.textContent=file.name;
//     };
// });


// submit button
// let form=document.querySelector("form");
// let inputs=document.querySelectorAll("input");
// let main=document.querySelector("#main");
// form.addEventListener("submit",function(dets){
//     dets.preventDefault();// form do not reload
//     console.log(inputs[0].value,inputs[1].value,inputs[2].value,inputs[3].value);
//     let card=document.createElement("div");
//     card.classList.add("card")
//     let profile=document.createElement("div");
//     profile.classList.add("profile");
//     let img=document.createElement("img");
//     img.setAttribute("src","inputs[3].value");
//     let h3=document.createElement("h3");
//     h3.textContent=inputs[0].value;
//     let h4=document.createElement("h4");
//     h4.textContent=inputs[1].value;
//     let p=document.createElement("p");
//     p.textContent=inputs[2].value;
//     profile.appendChild(img);
//     card.appendChild(profile);
//     card.appendChild(h3);
//     card.appendChild(h4);
//     card.appendChild(p);
//     main.appendChild(card);
//     inputs.forEach(function(val){ 
//             val.value="";
//         }
        
//     });
// });

//mouseover
// let abcd=document.querySelector("#abcd");
// abcd.addEventListener("mouseover",function(){
//     abcd.style.backgroundColor="yellow";
// });
// abcd.addEventListener("mouseout",function(){ 
//     abcd.style.backgroundColor="red";
// });
// window.addEventListener("mousemove",function(det){// here det is event object so event object is anything we get from the function whenever we use addEventListerner and target is anything on which the task or action or function is performed like here window is the target and type refers to the type of event when occur like here mousemove
//         if(inputs.type!=="submit"){
//     // console.log(det.clientX,det.clientY);
//     abcd.style.top=det.clientY+"px";
//     abcd.style.left=det.clientX+"px";
    
// });

//keyup


// Event Bubbling - jispe event aaega age uspar listener nhi hue toh hamara event uske parent pe listerner dhundhega aur aise karte hue upr badegha
// let ul=document.querySelector("ul");
// ul.addEventListener("click",function(){
//     alert("clicked"); // so as li elements do not have their own event listerner so they look towards their parent that is ul and if it has than that fucntion will be applied on child particular action also
// })
//event bubbling hota hai agr uska event hua fir bhi apne parent ke pass jaega aur unka bhi event run karega aur aise further move up hota jaega
//Event Capturing- 
// jabhi ap click karte ho ya koi bhi event raise karte ho to apka jo event flow hot hai vo  do phases mein chlta hai
//Phase 1 : Event top level element seneeche tak aaega
//Phase 2 : event raised element se parent ki taraf aaega
// aur phele phase 1 hota hai aur vo by default off hi rhti hai agr ham usse on karede toh phele phase1 ka answer milega
// let a=document.querySelector(".a");
// let b=document.querySelector(".b");
// let c=document.querySelector(".c");
// let btn=document.querySelector("button");
// a.addEventListener("click",function(){
//     console.log("A click");
// },true);// means that capturing face is on  an first the parent will execute and then children according to the event capturing and if we do not write true than by default it is false and event bubbling will be on and first the child will execute and then parent according to the event bubbling
// b.addEventListener("click",function(){
//     console.log("b click");
// });
// c.addEventListener("click",function(){
//     console.log("c click");
// },true);
// btn.addEventListener("click",function(){
//     console.log("button click");
// });
// live character counter
// let inp=document.querySelector("input");
// let sp=document.querySelector("#co");
// inp.addEventListener("input",function(){
//     sp.textContent=inp.value.length;
    
// });

// forms and its validation
// let nm=document.querySelector("#name");
// let form=document.querySelector("form");
// form.addEventListener("submit",function(det){
//     det.preventDefault();
//     if(nm.value.length<=2){
//         document.querySelector("#hide").style.display="block";
//     }
//     else{
//         document.querySelector("#hide").style.display="none";
//     }
// });

// validate email and password
// let email=document.querySelector("#email");
// let password=document.querySelector("#password");
// let form=document.querySelector("form");
// form.addEventListener("submit",function(det){
//     det.preventDefault();
//     document.querySelector("#emailError").textContent="";
//     document.querySelector("#passError").textContent="";
//     const emailRegex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//     const passwordRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
//     let isValid=true;
//     if(!emailRegex.test(email.value)){
//         document.querySelector("#emailError").textContent="Invalid email";
//         document.querySelector("#emailError").style.display="block";
//         isValid=false;
//     }
//     if(!passwordRegex.test(password.value)){
//         document.querySelector("#passError").textContent="Invalid password";
//         document.querySelector("#passError").style.display="block";
//         isValid=false;
//     }
//     if(isValid){
//         alert("Form submitted successfully");
//     }
// });

// Set timeout clear timeout
// setTimeout(function(){// it is the function which accept a function the particular task one want to perform and the time after which the task is performed in milliseconds like here time is 5000miliseconds which is 5 seconds
//     console.log("hello");
// },5000);
// setInterval(function(){// it is the function which accept a function the particular task one want to perform and the time after which the task is performed in milliseconds like here time is 5000miliseconds which is 5 seconds
//     console.log("hello"); //and set interval runs again and again after a specified time
// },5000);

// let tm=setTimeout(function(){// it is the function which accept a function the particular task one want to perform and the time after which the task is performed in milliseconds like here time is 5000miliseconds which is 5 seconds
// console.log("hello");
// },5000);
// clearTimeout(tm); // this will clear the timeout so we do not see anything printing in console after 5 seconds
// similarly the interval get cleared with help of clearInterval function

// let count=10;
// let s=setInterval(function(){
//     if(count>=1){
//         count--;
//         console.log(count);
//     }
//     else{
//         clearInterval(s);
//     }
// },1000);
// used for making progress bar like downloading etc


// let div=document.querySelector("div");
// setTimeout(function(){
//     alert("Hello");
// }
// ,3000);


// localStorage -> apke browser par data store karna jo ki browser band hone par bhi delete nhi hoga
//local and session - 5MB data
// sessionStorage -> ye aapke data temporarily store karta hai matlab ki tab band hua aur data gaya

// Cookies -> ye bhi data store karta hai and aapka data browser ke cookies name ki property mein save hota hai and ye cookie concept kam data ya light data ke liye hota hai
// 4kb data 


//localStorage
// store kaise kare, data fetch kaise kare , remove kaise kare , update kaise kare
// localStorage.setItem("name","arpita"); // store value
// let val=localStorage.getItem("name");// data fetch karna
// console.log(val);
// localStorage.removeItem("name");
// localStorage.setItem("name","arp"); // update item

// sessionStorage
//sessionStorage.setItem("name","arpita"); // can only set strings in the local storage as it only save strings only 
//sessionStorage.clear();// clear the whole session or local data

// cookies - cookies mein jo bhi data store karoge vo data page reload par automatically server par jaega

// document.cookie="email=arpita@12.com"; // set the cookies
// document.cookie="age=20";
// console.log(document.cookie);

// to store object in setItem in local storage we use JSON stringify
//let v=JSON.stringify([1,2,3,4,5]);// stringify the object
// localStorage.setItem("name",JSON.stringify([1,2,3,4,5]));
// console.log(localStorage);
//  // and to use it we use JSON.parse
// let a=JSON.parse(localStorage.getItem("name"));
// console.log(a);
// localStorage.clear();


// i have to make this on my own to change the theme preferences of light and darak mode

// function setDORL(){
//     if(window.matchMedia('(prefers-color-scheme:dark').matches){ // used to check the theme of os if it comes true then it is in dark mode else in light mode
//     document.body.classList.add(".dark");
//     document.body.classList.remove(".light");
// }
// else{
//     document.body.classList.add(".light");
//     document.body.classList.remove(".dark");
// }
// }
// setDORL();
// window.matchMedia("(prefers-color-schema:dark)").addEventListener("change",function(){
//     setDOrL();
// });
