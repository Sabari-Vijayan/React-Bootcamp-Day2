"use strict"

console.log("Hello World")

let body = document.getElementsByClassName("msg");

let demo = document.querySelector(".demo");

demo.innerHTML = 'The first paragraph with class = msg is:' + body[0].innerHTML;

let output = document.querySelector("#output")

output.innerHTML = "Whatever is this:" + body[1].innerHTML;

let btn = document.getElementById("btn");
let date  = document.getElementById("date");


function reveal(){
  date.innerHTML = Date();
}
