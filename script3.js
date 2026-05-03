let input=document.querySelector('input')
let button=document.querySelector('.btn')
let div=document.querySelector('div')
button.addEventListener("click",function(){
    let s=input.textContent
    if(Array.isArray(s)) div.textContent=Array;
    else if(!(NaN(t))) div.textContent=Number
    else if(typeof s=="string") div.textContent=String
    else if(typeof s=="boolean") div.textContent=Boolean
    if(!!s) div.h1.textContent=truly
    else div.h1.textContent=false

})