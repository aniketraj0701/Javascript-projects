// primitive data types(call by value)
//7 data types : string,Number,BOOlean,null
// undefined,symbol,BigInt

const score= 100;// number
const scoreValue=100.4;// number

const isLoggedIn=false//boolean
const outsideTemp=null// null
let userEmail;// undefined

const id=Symbol('123')
const anotherid=Symbol('123')
//console.log(id==anotherid);
//console.log(typeof anotherid);
// here both have same typeof : symbol
// BigInt
const bigNumber=567899999009090909;
// console.log(bigNumber)
// console.log(typeof bigNumber);


/// Reference(NOn primitve)
// array,object, function
const heros=[" shaktiman","naagraj","doga"]
// console.log("heros");
//  console.log( heros);

let myObj={// NOTE: comma(,)between the properities
    name:" Hitesh",
     age: 22,
     roll : 45,
     string: "a",
     isLoggedIn: true,
     //[mysym]:"123"
}
//console.log(myObj);// get all inside the obj
//console.log(myObj);


// function ko variable ke roop me store kar tha hu
const myfunction=function(){
    console.log("hello")
}
console.log(myfunction);// non primitve types return object that is function
// and typeof function is object function
// non primitve arr,objec=> function
// but function=> objectfunction




//// +++++++++++++++++++++++++++++++++++++++++
// stack(primitive),Heap(non primitve)
let myname="hiteshchoudhary"
let anothername=" Nileshchoudhary"
anothername="chai aur code"
//console.log(myname);
//console.log(anothername);
//this are the primitive data types stored in a stack by pass by value or copy

// Heap (Non primitive )
let userone={
    email:" user@google",
    upi: " user@ybl"
}
let usertwo=userone;
usertwo.email="baber@google"

//access
console.log(userone);
console.log(usertwo);
// yaaa phir only mail access
console.log(userone.email);
console.log(usertwo.email);



