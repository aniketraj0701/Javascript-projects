const name="hitesh"

// console.log( typeof name); it show the variable name is string datatype

const repocount = 50
// console.log(name +repocount +" value");
// console.log("name" +repocount +" value");
// this is the oldest way to use this so avoid this

// new methode 
// ` `=> backtrack denotes in only us english keyword
console.log(`hello my name is ${name}and my repocount is ${repocount}`);

// declaration of string 
// method 1 
const nam="vivek"
console.log(typeof nam);

// method 2  optimal method
const gameName=new String("vivek-rahul")
console.log(typeof gameName);

// properties
console.log(gameName[5]);
console.log(gameName.__proto__);// objects

// objects 
console.log(gameName.length);
console.log(gameName.toUpperCase());// CAPITAL ME HO GYA
console.log(gameName.charAt(2));
console.log(gameName.indexOf('v'));// v toh 2 place pe hai 

const newstring=gameName.substring(0,4)// (start,end) end waali index include nhi hoti hai
//console.log(newstring);

// slice me negative values deh skte hai and wo last se counting starting krega but substring always starts from beginning either 0or start with negative values
const anotherstring=gameName.slice(0,3);
//console.log(anotherstring);

// property for removing space and make clear correct woth the help of trim  
const newstringone= "    raj  ";
console.log(newstringone);
console.log(newstringone.trim());//remov starting or last spaces


const url="https.//hitesh.com/hitesh%20choudhary"
console.log(url.replace('%20','-'));
console.log(url.includes('hitesh'));
console.log(url.includes('v'));

//string ko array me change  with some references
console.log(gameName.split(''));
console.log(gameName.split('-'));

