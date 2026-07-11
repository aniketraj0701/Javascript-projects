const clock=document.querySelector('#clock');
// setinterval is used to run code multiple times
// setInterval(function(){
// console.log("hello")
//},1000); output: Hello Hello Hello..
setInterval(function(){
    let date=new Date();
    console.log(date.toLocaleTimeString());
   // clock.innerHTML=date.toLocaleTimeString();
       clock.textContent=date.toLocaleTimeString();

},1000);