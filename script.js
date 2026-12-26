let button=document.getElementById("button");
button.addEventListener("click" ,showmessage)

function showmessage()
{
    alert("Button Clicked Successfully");
}

let changetextbutton=document.getElementById("changetext");
changetextbutton.addEventListener("click",changetext)

function changetext()
{
let para=document.getElementById("Paragraph");
para.innerText="Text Updated Successfully";
console.log(para);   
}

let bgbutton=document.getElementById("bg");
bgbutton.addEventListener("click" ,backgroundchange)

function backgroundchange()
{
    document.body.style.backgroundColor="lightblue";
}

let input1=document.getElementById("form");
let paragraph=document.getElementById("para2");

input1.addEventListener("input",livetyping)

function livetyping()
{
    paragraph.innerText=input1.value; 
}

let divcontainer=document.getElementById("container");
divcontainer.addEventListener("mouseenter",changecolor)

function changecolor()
{
   divcontainer.style.color="lightblue";
}
divcontainer.addEventListener("mouseleave",originalcolor)

function originalcolor()
{
    divcontainer.style.color="lightgrey";
}

let doubleclick=document.getElementById("button2");
doubleclick.addEventListener("dblclick",dbleclick)

function dbleclick()
{
    alert("Double Click Detected");
}